import test from "node:test";
import assert from "node:assert/strict";
import { deleteSavedPlan, getSavedPlans, savePlan } from "../src/shared/plan-storage.js";

test("stores, reloads, and deletes a reviewed plan locally", async () => {
  const originalChrome = globalThis.chrome;
  const data = { savedPlans: [] };
  globalThis.chrome = {
    storage: {
      local: {
        async get(defaults) { return { savedPlans: data.savedPlans.length ? data.savedPlans : defaults.savedPlans }; },
        async set(next) { data.savedPlans = next.savedPlans; }
      }
    }
  };
  try {
    const saved = await savePlan({
      name: "Cadastro QA",
      instruction: "dados sintéticos",
      fields: [{ id: "field-0", label: "Nome", name: "name", type: "text", kind: "input" }],
      plan: [{ id: "field-0", label: "Nome", name: "name", type: "text", kind: "input", value: "Ada", source: "ai" }]
    });
    assert.equal((await getSavedPlans()).length, 1);
    assert.equal((await getSavedPlans())[0].name, "Cadastro QA");
    assert.equal((await getSavedPlans())[0].plan[0].type, "text");
    await deleteSavedPlan(saved.id);
    assert.equal((await getSavedPlans()).length, 0);
  } finally {
    globalThis.chrome = originalChrome;
  }
});
