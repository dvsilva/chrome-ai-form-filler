import test from "node:test";
import assert from "node:assert/strict";
import { generatePlan } from "../src/shared/provider.js";

test("uses local typed generation when no provider key is configured", async () => {
  const [item] = await generatePlan({ settings: { apiKey: "" }, instruction: "cadastro", preferLocal: true, fields: [{ id: "field-0", label: "E-mail", kind: "input", type: "email", sensitive: false }] });
  assert.equal(item.label, "E-mail");
  assert.match(item.value, /@/);
  assert.equal(item.generator, "internet.email");
});
