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

test("fills an empty AI value from its generator while preserving non-empty AI values", () => {
  const [empty, provided] = resolvePlanValues([
    { id: "field-0", value: "", generator: "lorem.sentence", source: "ai" },
    { id: "field-1", value: "AI value", generator: "lorem.sentence", source: "ai" }
  ], { preferLocal: false });
  assert.ok(empty.value.length > 0);
  assert.equal(empty.source, "faker");
  assert.equal(provided.value, "AI value");
  assert.equal(provided.source, "ai");
});
