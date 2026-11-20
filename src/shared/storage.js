import { providerDefaults } from "./providers.js";

const DEFAULTS = {
  providerId: "openrouter",
  endpoint: "https://openrouter.ai/api/v1/chat/completions",
  model: "openrouter/free",
  apiKey: "",
  defaultInstruction: "Preencha este formulário com dados sintéticos coerentes para um teste.",
  preferLocal: true
};

export async function getSettings() {
  const stored = await chrome.storage.local.get(DEFAULTS);
  return { ...DEFAULTS, ...stored };
}

export async function saveSettings(settings) {
  const provider = providerDefaults(settings.providerId || DEFAULTS.providerId);
  await chrome.storage.local.set({ ...DEFAULTS, ...provider, ...settings });
}

export { DEFAULTS };
