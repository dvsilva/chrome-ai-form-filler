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
