import { buildPrompt, parseJsonResponse, validatePlan } from "./prompt.js";
import { resolvePlanValues } from "./generator.js";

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
      reason: "Valor sintético gerado localmente."
    })), { preferLocal: true });
  }

  const response = await fetch(settings.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${settings.apiKey}` },
    body: JSON.stringify({
      model: settings.model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: buildPrompt({ instruction, fields }) }]
    })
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
