import { buildPrompt, parseJsonResponse, validatePlan, PLAN_RESPONSE_SCHEMA } from "./prompt.js";
import { resolvePlanValues } from "./generator.js";
import { getProvider } from "./providers.js";

export async function generatePlan({ settings, instruction, fields, preferLocal, onStatus }) {
  const provider = getProvider(settings.providerId);
  if (provider.id === "webai") return generateWithWebAi({ instruction, fields, preferLocal, onStatus });

  if (!settings.apiKey) {
    if (!preferLocal) throw new Error("Configure uma chave de API ou ative a geração local.");
    return resolvePlanValues(fields.filter((field) => !field.sensitive).map((field) => ({
      id: field.id,
      label: field.label,
      name: field.name || "",
      type: field.type || "",
      kind: field.kind,
      value: "",
      generator: generatorForField(field),
      confidence: 1,
      source: "faker",
      reason: "Valor sintético gerado localmente."
    })), { preferLocal: true });
  }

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
  return resolvePlanValues(validatePlan(parseJsonResponse(raw), fields, { allowEmpty: preferLocal }), { preferLocal });
}

async function generateWithWebAi({ instruction, fields, preferLocal, onStatus = () => {} }) {
  const LanguageModel = globalThis.LanguageModel;
  if (!LanguageModel) throw new Error("WebAI requer Chrome 138+ com o Prompt API disponível. Recarregue a extensão em chrome://extensions.");
  const modelOptions = { expectedInputs: [{ type: "text" }], expectedOutputs: [{ type: "text" }] };
  onStatus("Consultando a disponibilidade do modelo local…");
  const availability = await LanguageModel.availability(modelOptions);
  if (availability === "unavailable") throw new Error("O modelo WebAI não está disponível. Verifique chrome://on-device-internals e os requisitos de hardware e armazenamento do Chrome.");
  if (availability === "downloadable") onStatus("O Chrome iniciará o download do modelo local…");
  if (availability === "downloading") onStatus("O Chrome está baixando o modelo local…");
  const session = await LanguageModel.create({
    ...modelOptions,
    monitor(monitor) {
      monitor.addEventListener("downloadprogress", (event) => onStatus("Baixando modelo local: " + Math.round(event.loaded * 100) + "%"));
    },
    initialPrompts: [{ role: "system", content: buildPrompt({ instruction, fields }) }]
  });
  try {
    onStatus("Modelo local pronto. Gerando a proposta…");
    const raw = await session.prompt("Retorne agora somente o plano JSON solicitado.", { responseConstraint: PLAN_RESPONSE_SCHEMA });
    return resolvePlanValues(validatePlan(parseJsonResponse(raw), fields, { allowEmpty: preferLocal }), { preferLocal });
  } finally {
    session.destroy?.();
  }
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
