import test from "node:test";
import assert from "node:assert/strict";
import { generatePlan } from "../src/shared/provider.js";

test("uses local typed generation when no provider key is configured", async () => {
  const [item] = await generatePlan({ settings: { apiKey: "" }, instruction: "cadastro", preferLocal: true, fields: [{ id: "field-0", label: "E-mail", kind: "input", type: "email", sensitive: false }] });
  assert.equal(item.label, "E-mail");
  assert.match(item.value, /@/);
  assert.equal(item.generator, "internet.email");
  assert.equal(item.source, "faker");
});

test("uses the OpenRouter adapter with free-model routing headers", async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return new Response(JSON.stringify({ choices: [{ message: { content: '{"fields":[{"id":"field-0","value":"Ada","confidence":0.9}]}' } }] }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  try {
    const [item] = await generatePlan({ settings: { providerId: "openrouter", apiKey: "or-key", model: "openrouter/free" }, instruction: "cadastro", preferLocal: false, fields: [{ id: "field-0", label: "Nome", kind: "input", type: "text", sensitive: false }] });
    assert.equal(item.value, "Ada");
    assert.equal(request.url, "https://openrouter.ai/api/v1/chat/completions");
    assert.equal(request.options.headers["X-Title"], "Chrome AI Form Filler");
    assert.equal(JSON.parse(request.options.body).model, "openrouter/free");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("uses Chrome WebAI Prompt API locally without an API key", async () => {
  const originalLanguageModel = globalThis.LanguageModel;
  let destroyed = false;
  const statuses = [];
  globalThis.LanguageModel = {
    availability: async () => "available",
    create: async (options) => {
      assert.equal(options.initialPrompts[0].role, "system");
      options.monitor({ addEventListener: (name, callback) => callback({ loaded: 0.42, name }) });
      return {
        prompt: async (_input, promptOptions) => {
          assert.equal(promptOptions.responseConstraint.type, "object");
          return '{"fields":[{"id":"field-0","value":"Local WebAI","confidence":0.95,"reason":"modelo integrado"}]}';
        },
        destroy: () => { destroyed = true; }
      };
    }
  };
  try {
    const [item] = await generatePlan({ settings: { providerId: "webai", model: "chrome-built-in" }, instruction: "cadastro", preferLocal: false, onStatus: (status) => statuses.push(status), fields: [{ id: "field-0", label: "Nome", kind: "input", type: "text", sensitive: false }] });
    assert.equal(item.value, "Local WebAI");
    assert.equal(item.source, "ai");
    assert.ok(statuses.some((status) => status.includes("42%")));
    assert.ok(statuses.some((status) => status.includes("Modelo local pronto")));
    assert.equal(destroyed, true);
  } finally {
    globalThis.LanguageModel = originalLanguageModel;
  }
});
