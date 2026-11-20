import test from "node:test";
import assert from "node:assert/strict";
import { generateValue, resolvePlanValues } from "../src/shared/generator.js";
test("generates typed synthetic values", () => {
  assert.match(generateValue("internet.email"), /@/);
  assert.match(generateValue("person.fullName"), /\S+\s+\S+/);
});
test("resolves generator intents without provider data", () => {
  const [item] = resolvePlanValues([{ id: "field-0", value: "", generator: "internet.email" }]);
  assert.match(item.value, /@/);
});
