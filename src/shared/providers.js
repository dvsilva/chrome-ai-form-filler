export const PROVIDERS = {
  webai: {
    id: "webai",
    label: "WebAI · Chrome local",
    description: "Use o Prompt API nativo do Chrome para gerar localmente, sem chave e sem enviar dados para a nuvem.",
    endpoint: "",
    models: [{ id: "chrome-built-in", label: "Modelo integrado do Chrome", local: true }],
    docsUrl: "https://developer.chrome.com/docs/ai/prompt-api",
    local: true
  },
  openrouter: {
    id: "openrouter",
    label: "OpenRouter",
    description: "Use modelos gratuitos e pagos em uma única API compatível com OpenAI.",
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    models: [
      { id: "openrouter/free", label: "Free router · recomendado", free: true },
      { id: "openai/gpt-oss-120b:free", label: "OpenAI GPT-OSS 120B · free", free: true },
      { id: "meta-llama/llama-3.3-8b-instruct:free", label: "Llama 3.3 8B · free", free: true }
    ],
    docsUrl: "https://openrouter.ai/docs"
  },
  openai: {
    id: "openai",
    label: "OpenAI",
    description: "Use a API oficial da OpenAI com seu próprio modelo.",
    endpoint: "https://api.openai.com/v1/chat/completions",
    models: [
      { id: "gpt-4o-mini", label: "GPT-4o mini" },
      { id: "gpt-4.1-mini", label: "GPT-4.1 mini" }
    ],
    docsUrl: "https://platform.openai.com/docs"
  },
  custom: {
    id: "custom",
    label: "Outro endpoint compatível",
    description: "Conecte qualquer serviço que aceite o formato Chat Completions.",
    endpoint: "",
    models: [],
    docsUrl: ""
  }
};

export function getProvider(providerId) {
  return PROVIDERS[providerId] || PROVIDERS.openrouter;
}

export function listProviders() {
  return Object.values(PROVIDERS);
}

export function providerDefaults(providerId) {
  const provider = getProvider(providerId);
  return { providerId: provider.id, endpoint: provider.endpoint, model: provider.models[0]?.id || "" };
}
