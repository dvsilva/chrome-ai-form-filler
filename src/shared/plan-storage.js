const KEY = "savedPlans";
const MAX_PLANS = 20;

function createId() {
  return globalThis.crypto?.randomUUID?.() || `plan-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export async function getSavedPlans() {
  const stored = await chrome.storage.local.get({ [KEY]: [] });
  return Array.isArray(stored[KEY]) ? stored[KEY] : [];
}

export async function savePlan({ name, instruction, fields, plan }) {
  const record = {
    id: createId(),
    name: name.trim() || "Plano sem nome",
    instruction: instruction.trim(),
    fields: fields.map(({ id, label, name: fieldName, type, kind }) => ({ id, label, name: fieldName, type, kind })),
    plan: plan.map(({ id, label, name: fieldName, type, kind, value, generator, confidence, reason, source }) => ({ id, label, name: fieldName, type, kind, value, generator, confidence, reason, source })),
    createdAt: new Date().toISOString()
  };
  const plans = await getSavedPlans();
  await chrome.storage.local.set({ [KEY]: [record, ...plans].slice(0, MAX_PLANS) });
  return record;
}

export async function deleteSavedPlan(id) {
  const plans = await getSavedPlans();
  await chrome.storage.local.set({ [KEY]: plans.filter((plan) => plan.id !== id) });
}
