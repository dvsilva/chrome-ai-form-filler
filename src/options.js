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
}

renderProvider(settings.providerId, settings.model);
providerSelect.addEventListener("change", () => { const defaults = providerDefaults(providerSelect.value); $("endpoint").value = defaults.endpoint; renderProvider(providerSelect.value, defaults.model); });
modelSelect.addEventListener("change", () => customModelRow.classList.toggle("hidden", modelSelect.value !== "__custom__"));
$("settings-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const model = modelSelect.value === "__custom__" ? $("custom-model").value.trim() : modelSelect.value;
  await saveSettings({ providerId: providerSelect.value, endpoint: $("endpoint").value.trim(), model, apiKey: $("api-key").value.trim(), defaultInstruction: $("default-instruction").value.trim(), preferLocal: $("prefer-local").checked });
  $("status").textContent = "Salvo localmente.";
});
