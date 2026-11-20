const DEFAULTS = {
  endpoint: "https://api.openai.com/v1/chat/completions",
  model: "gpt-4o-mini",
  apiKey: "",
  defaultInstruction: "Preencha este formulário com dados sintéticos coerentes para um teste.",
  preferLocal: true
};

export async function getSettings() {
  const stored = await chrome.storage.local.get(DEFAULTS);
  return { ...DEFAULTS, ...stored };
}

export async function saveSettings(settings) {
  await chrome.storage.local.set({ ...DEFAULTS, ...settings });
}

export { DEFAULTS };
