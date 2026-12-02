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

test("does not replace an empty AI value unless local generation is explicitly enabled", () => {
  const [empty, provided] = resolvePlanValues([
    { id: "field-0", value: "", generator: "lorem.sentence", source: "ai" },
    { id: "field-1", value: "AI value", generator: "lorem.sentence", source: "ai" }
  ], { preferLocal: false });
  assert.equal(empty.value, "");
  assert.equal(empty.source, "ai");
  assert.equal(provided.value, "AI value");
  assert.equal(provided.source, "ai");
  const [local] = resolvePlanValues([{ id: "field-2", value: "", generator: "lorem.sentence", source: "ai" }], { preferLocal: true });
  assert.ok(local.value.length > 0);
  assert.equal(local.source, "faker");
});
