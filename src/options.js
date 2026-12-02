import { getSettings, saveSettings } from "./shared/storage.js";
import { listProviders, getProvider, providerDefaults } from "./shared/providers.js";

const $ = (id) => document.getElementById(id);
const settings = await getSettings();
const providerSelect = $("provider");
const modelSelect = $("model-select");
const customModelRow = $("custom-model-row");
providerSelect.innerHTML = listProviders().map((provider) => `<option value="${provider.id}">${provider.label}</option>`).join("");
providerSelect.value = settings.providerId;
$("endpoint").value = settings.endpoint;
$("api-key").value = settings.apiKey;
$("default-instruction").value = settings.defaultInstruction;
$("prefer-local").checked = settings.preferLocal;

function renderProvider(providerId, selectedModel = settings.model) {
  const provider = getProvider(providerId);
  $("provider-description").textContent = provider.description;
  modelSelect.innerHTML = [...provider.models, { id: "__custom__", label: "Outro model ID…" }].map((model) => `<option value="${model.id}">${model.label}</option>`).join("");
  const known = provider.models.some((model) => model.id === selectedModel);
  modelSelect.value = known ? selectedModel : "__custom__";
  $("custom-model").value = known ? "" : selectedModel;
  customModelRow.classList.toggle("hidden", known);
  const local = provider.local === true;
  $("endpoint-row").classList.toggle("hidden", local);
  $("api-key-row").classList.toggle("hidden", local);
  $("endpoint").required = !local;
  $("provider-status").textContent = local ? "Execução local. O Chrome pode baixar o modelo na primeira utilização." : "A chave e os metadados selecionados serão enviados ao endpoint configurado.";
  if (local) checkWebAiAvailability();
}

async function checkWebAiAvailability() {
  if (!globalThis.LanguageModel) return $("provider-status").textContent = "WebAI indisponível neste perfil. Use Chrome 138+ e recarregue a extensão em chrome://extensions.";
  try {
    const availability = await globalThis.LanguageModel.availability({ expectedInputs: [{ type: "text" }], expectedOutputs: [{ type: "text" }] });
    const labels = { available: "WebAI pronto para uso local.", downloadable: "WebAI disponível; o modelo será baixado no primeiro uso.", downloading: "WebAI está baixando o modelo local." };
    $("provider-status").textContent = labels[availability] || `WebAI: ${availability}. Consulte chrome://on-device-internals.`;
  } catch (error) {
    $("provider-status").textContent = `WebAI não pôde ser consultado: ${error.message}`;
  }
}

renderProvider(settings.providerId, settings.model);
providerSelect.addEventListener("change", () => { const defaults = providerDefaults(providerSelect.value); $("endpoint").value = defaults.endpoint; renderProvider(providerSelect.value, defaults.model); });
modelSelect.addEventListener("change", () => customModelRow.classList.toggle("hidden", modelSelect.value !== "__custom__"));
async function requestEndpointPermission(endpoint, providerId) {
  const provider = getProvider(providerId);
  if (provider.local) return;
  let url;
  try { url = new URL(endpoint); } catch { throw new Error("Informe um endpoint HTTPS válido."); }
  if (url.protocol !== "https:") throw new Error("Por segurança, endpoints externos precisam usar HTTPS.");
  if (!provider.endpoint || new URL(provider.endpoint).origin !== url.origin) throw new Error("Endpoints personalizados exigem uma revisão do Manifest antes de serem usados.");
  if (!chrome.permissions?.request) return;
  const granted = await chrome.permissions.request({ origins: [url.origin + "/*"] });
  if (!granted) throw new Error("A permissão de rede foi recusada. O provedor externo não foi salvo.");
}
$("settings-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const model = modelSelect.value === "__custom__" ? $("custom-model").value.trim() : modelSelect.value;
  $("status").textContent = "Validando configuração…";
  try {
    await requestEndpointPermission($("endpoint").value.trim(), providerSelect.value);
    await saveSettings({ providerId: providerSelect.value, endpoint: $("endpoint").value.trim(), model, apiKey: $("api-key").value.trim(), defaultInstruction: $("default-instruction").value.trim(), preferLocal: $("prefer-local").checked });
    $("status").textContent = "Salvo localmente.";
  } catch (error) {
    $("status").textContent = error.message;
  }
});
