import { getSettings } from "./shared/storage.js";
import { generatePlan } from "./shared/provider.js";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  handleMessage(message).then(sendResponse).catch((error) => sendResponse({ ok: false, error: error.message }));
  return true;
});

async function handleMessage(message) {
  if (message.type === "inspect") {
    const tab = await activeTab();
    const [result] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: inspectPage });
    return { ok: true, fields: result?.result || [] };
  }
  if (message.type === "generate") {
    const settings = await getSettings();
    const plan = await generatePlan({ settings, instruction: message.instruction, fields: message.fields, preferLocal: message.preferLocal });
    return { ok: true, plan };
  }
  if (message.type === "apply") {
    const tab = await activeTab();
    const [result] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: applyPlan, args: [message.plan] });
    return { ok: true, result: result?.result || { applied: 0, skipped: 0 } };
  }
  throw new Error("Mensagem desconhecida.");
}

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) throw new Error("Nenhuma aba ativa encontrada.");
  if (!/^https?:/i.test(tab.url || "")) throw new Error("Abra uma página HTTP ou HTTPS.");
  return tab;
}

function inspectPage() {
  const controls = [...document.querySelectorAll("input, textarea, select")];
  return controls.map((element, index) => {
    const type = (element.getAttribute("type") || element.tagName).toLowerCase();
    const label = element.labels?.[0]?.innerText?.trim() || element.getAttribute("aria-label") || element.getAttribute("placeholder") || element.name || `Campo ${index + 1}`;
    const sensitive = /password|token|secret|cvv|card|senha|cpf|ssn|health|saúde/i.test(`${label} ${element.name} ${type}`);
    return {
      id: `field-${index}`,
      label,
      name: element.name || "",
      type,
      kind: element.tagName.toLowerCase(),
      required: Boolean(element.required),
      sensitive,
      hasValue: Boolean(element.value || element.checked),
      options: element.tagName === "SELECT" ? [...element.options].slice(0, 30).map((option) => option.textContent.trim()) : []
    };
  }).filter((field) => !field.sensitive && field.type !== "hidden" && field.type !== "file");
}

function applyPlan(plan) {
  const controls = [...document.querySelectorAll("input, textarea, select")];
  let applied = 0;
  let skipped = 0;
  const setValue = (element, value) => {
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), "value")?.set;
    if (setter) setter.call(element, String(value ?? "")); else element.value = String(value ?? "");
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    element.dispatchEvent(new Event("blur", { bubbles: true }));
  };
  for (const item of plan) {
    const index = Number(String(item.id).replace("field-", ""));
    const element = controls[index];
    if (!element || element.disabled || element.readOnly || element.type === "hidden" || element.type === "file") { skipped += 1; continue; }
    if (element.type === "checkbox" || element.type === "radio") {
      element.checked = item.value === true || String(item.value).toLowerCase() === "true";
      element.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (element.tagName === "SELECT") {
      const target = [...element.options].find((option) => option.value === item.value || option.textContent.trim() === String(item.value));
      if (!target) { skipped += 1; continue; }
      element.value = target.value;
      element.dispatchEvent(new Event("change", { bubbles: true }));
    } else setValue(element, item.value);
    applied += 1;
  }
  return { applied, skipped };
}
