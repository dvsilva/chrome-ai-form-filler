import { getSettings, saveSettings } from "./shared/storage.js";
const settings = await getSettings();
document.getElementById("endpoint").value = settings.endpoint;
document.getElementById("model").value = settings.model;
document.getElementById("api-key").value = settings.apiKey;
document.getElementById("default-instruction").value = settings.defaultInstruction;
document.getElementById("prefer-local").checked = settings.preferLocal;
document.getElementById("settings-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  await saveSettings({ endpoint: document.getElementById("endpoint").value.trim(), model: document.getElementById("model").value.trim(), apiKey: document.getElementById("api-key").value.trim(), defaultInstruction: document.getElementById("default-instruction").value.trim(), preferLocal: document.getElementById("prefer-local").checked });
  document.getElementById("status").textContent = "Salvo localmente.";
});
