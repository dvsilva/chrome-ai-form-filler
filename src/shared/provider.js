import { buildPrompt, parseJsonResponse, validatePlan } from "./prompt.js";
import { resolvePlanValues } from "./generator.js";
import { getProvider } from "./providers.js";

export async function generatePlan({ settings, instruction, fields, preferLocal }) {
  if (!settings.apiKey) {
    if (!preferLocal) throw new Error("Configure uma chave de API ou ative a geração local.");
    return resolvePlanValues(fields.filter((field) => !field.sensitive).map((field) => ({
      id: field.id,
      label: field.label,
      kind: field.kind,
      value: "",
      generator: generatorForField(field),
      confidence: 1,
      source: "faker",
      reason: "Valor sintético gerado localmente."
    })), { preferLocal: true });
  }

  const provider = getProvider(settings.providerId);
  const endpoint = settings.endpoint || provider.endpoint;
  if (!endpoint) throw new Error("Configure o endpoint do provedor.");
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${settings.apiKey}` };
  if (provider.id === "openrouter") {
    headers["HTTP-Referer"] = "https://github.com/dvsilva/chrome-ai-form-filler";
    headers["X-Title"] = "Chrome AI Form Filler";
  }
  const requestBody = {
    model: settings.model || provider.models[0]?.id,
    temperature: 0.2,
    messages: [{ role: "system", content: buildPrompt({ instruction, fields }) }]
  };
  if (provider.id !== "openrouter") requestBody.response_format = { type: "json_object" };
  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify(requestBody)
  });
  if (!response.ok) throw new Error(`Provider respondeu HTTP ${response.status}.`);
  const payload = await response.json();
  const raw = payload.choices?.[0]?.message?.content;
  return resolvePlanValues(validatePlan(parseJsonResponse(raw), fields), { preferLocal });
}

function generatorForField(field) {
  const text = `${field.label} ${field.name || ""} ${field.type || ""}`.toLowerCase();
  if (text.includes("email")) return "internet.email";
  if (text.includes("phone") || text.includes("telefone") || text.includes("celular")) return "phone.number";
  if (text.includes("first") || text.includes("nome")) return "person.firstName";
  if (text.includes("last") || text.includes("sobrenome")) return "person.lastName";
  if (text.includes("date") || text.includes("data")) return "date.past";
  if (field.type === "number") return "number.int";
  if (text.includes("company") || text.includes("empresa")) return "company.name";
  return "lorem.sentence";
}
