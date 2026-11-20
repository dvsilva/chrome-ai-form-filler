import { getSettings } from "./shared/storage.js";
import { getProvider } from "./shared/providers.js";

const $ = (id) => document.getElementById(id);
let fields = [];
let plan = [];

function message(text, kind = "") { $("message").textContent = text; $("message").className = `message ${kind}`; }
function send(type, payload = {}) { return new Promise((resolve) => chrome.runtime.sendMessage({ type, ...payload }, resolve)); }

async function inspect() {
  message("Lendo controles visíveis da página…");
  const response = await send("inspect");
  if (!response?.ok) return message(response?.error || "Não foi possível inspecionar a página.", "error");
  fields = response.fields;
  $("fields-section").classList.remove("hidden");
  $("field-count").textContent = `${fields.length} ${fields.length === 1 ? "campo" : "campos"}`;
  $("field-list").innerHTML = fields.map((field) => `<label class="field-row"><input type="checkbox" data-field-id="${field.id}" checked><span class="field-meta"><strong>${escapeHtml(field.label)}</strong><span>${field.type}${field.required ? " · obrigatório" : ""}${field.hasValue ? " · já preenchido" : ""}</span></span></label>`).join("") || `<div class="card">Nenhum campo seguro encontrado.</div>`;
  $("generate").disabled = !fields.length;
  message(fields.length ? "Selecione os campos e gere uma proposta." : "A página não possui campos seguros.", fields.length ? "ok" : "");
}

async function generate() {
  const selected = new Set([...document.querySelectorAll("[data-field-id]:checked")].map((input) => input.dataset.fieldId));
  const chosen = fields.filter((field) => selected.has(field.id));
  if (!chosen.length) return message("Selecione pelo menos um campo.", "error");
  $("generate").disabled = true; message("Gerando uma proposta revisável…");
  const response = await send("generate", { instruction: $("instruction").value, fields: chosen, preferLocal: $("prefer-local").checked });
  $("generate").disabled = false;
  if (!response?.ok) return message(response?.error || "A geração falhou.", "error");
  plan = response.plan;
  $("plan-section").classList.remove("hidden");
  $("plan-badge").textContent = `${plan.length} alterações`;
  $("plan-list").innerHTML = plan.map((item, index) => `<label class="plan-row"><strong>${escapeHtml(item.label)}</strong><small>${item.generator ? `gerado por ${escapeHtml(item.generator)}` : "retorno da IA"} · confiança ${Math.round(item.confidence * 100)}%</small><input data-plan-index="${index}" value="${escapeAttr(item.value)}" aria-label="Valor para ${escapeAttr(item.label)}"></label>`).join("");
  $("apply").disabled = !plan.length; message("Revise cada valor. Nada foi alterado na página ainda.", "ok");
}

async function apply() {
  const edited = plan.map((item, index) => ({ ...item, value: document.querySelector(`[data-plan-index="${index}"]`)?.value ?? item.value }));
  $("apply").disabled = true; message("Aplicando valores selecionados…");
  const response = await send("apply", { plan: edited });
  if (!response?.ok) { $("apply").disabled = false; return message(response?.error || "Não foi possível aplicar.", "error"); }
  message(`${response.result.applied} campo(s) preenchido(s). Nenhum formulário foi enviado.`, "ok");
}

function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char])); }
function escapeAttr(value) { return escapeHtml(value); }

$("instruction").value = (await getSettings()).defaultInstruction;
$("inspect").addEventListener("click", inspect);
$("generate").addEventListener("click", generate);
$("apply").addEventListener("click", apply);
$("settings").addEventListener("click", () => chrome.runtime.openOptionsPage());
$("options").addEventListener("click", () => chrome.runtime.openOptionsPage());
getSettings().then((settings) => { const provider = getProvider(settings.providerId); $("provider-status").textContent = settings.apiKey ? `${provider.label} · ${settings.model}` : "Modo local disponível · IA não configurada"; });
