import { getSettings } from "./shared/storage.js";
import { getProvider } from "./shared/providers.js";
import { generatePlan } from "./shared/provider.js";
import { deleteSavedPlan, getSavedPlans, savePlan } from "./shared/plan-storage.js";

const $ = (id) => document.getElementById(id);
let fields = [];
let plan = [];
let savedPlans = [];
let currentStep = 1;
const completedSteps = new Set();

function message(text, kind = "") { $("message").textContent = text; $("message").className = `message ${kind}`; }
function send(type, payload = {}) { return new Promise((resolve) => chrome.runtime.sendMessage({ type, ...payload }, resolve)); }

function setStep(step) {
  if (step > 1 && !completedSteps.has(step - 1)) return;
  currentStep = step;
  document.querySelectorAll("[data-step-panel]").forEach((panel) => panel.classList.toggle("hidden", Number(panel.dataset.stepPanel) !== step));
  document.querySelectorAll(".step-tab").forEach((tab) => {
    const tabStep = Number(tab.dataset.step);
    tab.classList.toggle("active", tabStep === step);
    tab.classList.toggle("complete", completedSteps.has(tabStep));
    tab.setAttribute("aria-selected", String(tabStep === step));
  });
}

function enableStep(step) {
  const tab = document.querySelector(`[data-step="${step}"]`);
  if (tab) tab.disabled = false;
}

function sourceLabel(source) {
  return { ai: "IA", faker: "Faker local", manual: "Editado por você" }[source] || "Indefinido";
}

function sourceClass(source) { return `source-${source || "unknown"}`; }

$("version").textContent = "v" + chrome.runtime.getManifest().version;

function renderSavedPlans() {
  const select = $("saved-plan-select");
  const selected = select.value;
  select.innerHTML = "<option value=\"\">Selecione um plano salvo</option>" + savedPlans.map((saved) => "<option value=\"" + escapeAttr(saved.id) + "\">" + escapeHtml(saved.name) + " · " + new Date(saved.createdAt).toLocaleDateString("pt-BR") + "</option>").join("");
  select.value = savedPlans.some((saved) => saved.id === selected) ? selected : "";
  $("load-plan").disabled = !fields.length || !select.value;
  $("delete-plan").disabled = !select.value;
}

function sameField(left, right) {
  return left.label === right.label &&
    (!right.name || left.name === right.name) &&
    (!right.type || left.type === right.type) &&
    (!right.kind || left.kind === right.kind);
}

function reconcileSavedPlan(saved) {
  const used = new Set();
  return saved.plan.map((item) => {
    const exact = fields.find((field) => !used.has(field.id) && field.id === item.id && sameField(field, item));
    const match = exact || fields.find((field) => !used.has(field.id) && sameField(field, item));
    if (!match) throw new Error("O campo \"" + item.label + "\" não corresponde à página atual. Inspecione a página novamente ou gere um novo plano.");
    used.add(match.id);
    return { ...item, id: match.id, label: match.label, name: match.name, type: match.type, kind: match.kind };
  });
}

function renderPlan(messageText = "Prévia pronta. Nada foi alterado na página; revise e continue para confirmar.", kind = "ok") {
  $("plan-section").classList.remove("hidden");
  $("plan-badge").textContent = plan.length + " alterações";
  $("plan-list").innerHTML = plan.map((item, index) => "<label class=\"plan-row\"><div class=\"plan-title\"><strong>" + escapeHtml(item.label) + "</strong><span class=\"source-badge " + sourceClass(item.source) + "\">" + sourceLabel(item.source) + "</span></div><small>" + (item.generator ? "gerador " + escapeHtml(item.generator) : item.reason ? escapeHtml(item.reason) : "resposta direta") + " · confiança " + Math.round(item.confidence * 100) + "%</small><input data-plan-index=\"" + index + "\" value=\"" + escapeAttr(item.value) + "\" aria-label=\"Valor para " + escapeAttr(item.label) + "\"></label>").join("");
  $("save-plan").disabled = !plan.length;
  $("to-apply").disabled = !plan.length;
  completedSteps.add(2);
  enableStep(3);
  setStep(3);
  message(messageText, kind);
}

async function loadSavedPlan() {
  const saved = savedPlans.find((item) => item.id === $("saved-plan-select").value);
  if (!saved) return message("Selecione um plano salvo.", "error");
  if (!fields.length) return message("Inspecione a página atual antes de carregar um plano salvo.", "error");
  try {
    plan = reconcileSavedPlan(saved);
    $("instruction").value = saved.instruction || $("instruction").value;
    $("plan-name").value = saved.name;
    renderPlan("Plano \"" + saved.name + "\" carregado. Revise antes de aplicar; nenhuma nova geração foi feita.");
  } catch (error) {
    message(error.message, "error");
  }
}

async function saveCurrentPlan() {
  if (!plan.length) return message("Gere ou carregue um plano antes de salvar.", "error");
  plan = plan.map((item, index) => ({ ...item, value: document.querySelector(`[data-plan-index="${index}"]`)?.value ?? item.value }));
  const selectedFields = fields.filter((field) => plan.some((item) => item.id === field.id));
  const saved = await savePlan({ name: $("plan-name").value, instruction: $("instruction").value, fields: selectedFields, plan });
  savedPlans = [saved, ...savedPlans].slice(0, 20);
  renderSavedPlans();
  $("saved-plan-select").value = saved.id;
  $("delete-plan").disabled = false;
  message("Plano \"" + saved.name + "\" salvo localmente. Você poderá carregá-lo após inspecionar a página.", "ok");
}

async function removeSavedPlan() {
  const id = $("saved-plan-select").value;
  if (!id) return;
  const saved = savedPlans.find((item) => item.id === id);
  if (!saved || !window.confirm("Excluir o plano \"" + saved.name + "\"?")) return;
  await deleteSavedPlan(id);
  savedPlans = savedPlans.filter((item) => item.id !== id);
  renderSavedPlans();
  message("Plano salvo excluído.", "ok");
}

async function inspect() {
  message("Lendo controles visíveis da página…");
  const response = await send("inspect");
  if (!response?.ok) return message(response?.error || "Não foi possível inspecionar a página.", "error");
  fields = response.fields;
  $("fields-section").classList.remove("hidden");
  $("field-count").textContent = `${fields.length} ${fields.length === 1 ? "campo" : "campos"}`;
  $("field-list").innerHTML = fields.map((field) => `<label class="field-row"><input type="checkbox" data-field-id="${field.id}" checked><span class="field-meta"><strong>${escapeHtml(field.label)}</strong><span>${field.type}${field.required ? " · obrigatório" : ""}${field.hasValue ? " · já preenchido" : ""}</span></span></label>`).join("") || `<div class="card">Nenhum campo seguro encontrado.</div>`;
  $("generate").disabled = !fields.length;
  renderSavedPlans();
  if (fields.length) { completedSteps.add(1); enableStep(2); setStep(2); }
  message(fields.length ? "Selecione os campos e gere uma proposta." : "A página não possui campos seguros.", fields.length ? "ok" : "");
}

async function generate() {
  const selected = new Set([...document.querySelectorAll("[data-field-id]:checked")].map((input) => input.dataset.fieldId));
  const chosen = fields.filter((field) => selected.has(field.id));
  if (!chosen.length) return message("Selecione pelo menos um campo.", "error");
  $("generate").disabled = true; message("Gerando uma proposta revisável…");
  let response;
  try {
    const settings = await getSettings();
    response = settings.providerId === "webai"
      ? { ok: true, plan: await generatePlan({ settings, instruction: $("instruction").value, fields: chosen, preferLocal: $("prefer-local").checked, onStatus: (status) => message(status) }) }
      : await send("generate", { instruction: $("instruction").value, fields: chosen, preferLocal: $("prefer-local").checked });
  } catch (error) {
    response = { ok: false, error: error.message };
  }
  $("generate").disabled = false;
  if (!response?.ok) return message(response?.error || "A geração falhou.", "error");
  plan = response.plan;
  $("plan-name").value = "";
  renderPlan();
}

async function apply() {
  const edited = plan.map((item, index) => ({ ...item, value: document.querySelector(`[data-plan-index="${index}"]`)?.value ?? item.value }));
  $("apply").disabled = true; message("Aplicando valores selecionados…");
  let response;
  try { response = await send("apply", { plan: edited }); } catch (error) { response = { ok: false, error: error.message }; }
  if (!response?.ok) { $("apply").disabled = false; return message(response?.error || "Não foi possível aplicar.", "error"); }
  completedSteps.add(4); setStep(4);
  if (!response.result.applied) {
    $("apply").disabled = false;
    return message("Nenhum campo foi alterado. A página pode ter sido recarregada ou os campos podem estar bloqueados; volte à etapa 01 e inspecione novamente.", "error");
  }
  message(`${response.result.applied} campo(s) preenchido(s)${response.result.skipped ? `; ${response.result.skipped} ignorado(s)` : ""}. Nenhum formulário foi enviado.`, "ok");
}

function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char])); }
function escapeAttr(value) { return escapeHtml(value); }

$("instruction").value = (await getSettings()).defaultInstruction;
getSettings().then((settings) => { $("prefer-local").checked = settings.preferLocal; });
getSavedPlans().then((plans) => { savedPlans = plans; renderSavedPlans(); });
$("inspect").addEventListener("click", inspect);
$("generate").addEventListener("click", generate);
$("saved-plan-select").addEventListener("change", renderSavedPlans);
$("load-plan").addEventListener("click", loadSavedPlan);
$("save-plan").addEventListener("click", saveCurrentPlan);
$("delete-plan").addEventListener("click", removeSavedPlan);
$("to-apply").addEventListener("click", () => { completedSteps.add(3); enableStep(4); $("apply").disabled = false; setStep(4); message("Confira a confirmação final antes de alterar a página.", "ok"); });
$("apply").addEventListener("click", apply);
document.querySelectorAll(".step-tab").forEach((tab) => tab.addEventListener("click", () => setStep(Number(tab.dataset.step))));
document.addEventListener("input", (event) => {
  const index = event.target.dataset?.planIndex;
  if (index === undefined || !plan[index]) return;
  plan[index].source = "manual";
  const badge = event.target.closest(".plan-row")?.querySelector(".source-badge");
  if (badge) { badge.className = `source-badge ${sourceClass("manual")}`; badge.textContent = sourceLabel("manual"); }
});
$("settings").addEventListener("click", () => chrome.runtime.openOptionsPage());
$("options").addEventListener("click", () => chrome.runtime.openOptionsPage());
getSettings().then((settings) => { const provider = getProvider(settings.providerId); $("provider-status").textContent = settings.apiKey ? `${provider.label} · ${settings.model}` : "Modo local disponível · IA não configurada"; });
