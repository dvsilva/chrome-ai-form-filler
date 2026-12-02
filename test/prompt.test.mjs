import test from "node:test";
import assert from "node:assert/strict";
import { buildPrompt, parseJsonResponse, validatePlan } from "../src/shared/prompt.js";
test("builds a prompt with field IDs and generator catalog", () => {
  const prompt = buildPrompt({ instruction: "cadastro fictício", fields: [{ id: "field-0", label: "E-mail", type: "email" }] });
  assert.match(prompt, /field-0/);
  assert.match(prompt, /internet.email/);
  assert.match(prompt, /non-empty value/);
  assert.match(prompt, /Lorem ipsum dolor sit amet/);
});
test("parses fenced JSON and validates known fields", () => {
  const plan = validatePlan(parseJsonResponse("```json\n{\"fields\":[{\"id\":\"field-0\",\"value\":\"a@b.test\",\"confidence\":0.9}]}\n```"), [{ id: "field-0", label: "E-mail", kind: "input", sensitive: false }]);
  assert.equal(plan[0].value, "a@b.test");
  assert.equal(plan[0].confidence, 0.9);
});
test("rejects fields that were not inspected", () => {
  assert.throws(() => validatePlan([{ id: "field-9", value: "x" }], [{ id: "field-0", label: "Name", sensitive: false }]));
});

test("rejects empty AI values by default", () => {
  assert.throws(() => validatePlan([{ id: "field-0", value: "" }], [{ id: "field-0", label: "Observações", sensitive: false }]), /valor vazio/);
  assert.doesNotThrow(() => validatePlan([{ id: "field-0", value: "" }], [{ id: "field-0", label: "Observações", sensitive: false }], { allowEmpty: true }));
});
