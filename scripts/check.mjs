import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
const root = resolve(process.cwd());
const manifest = JSON.parse(await readFile(resolve(root, "public/manifest.json"), "utf8"));
if (manifest.manifest_version !== 3) throw new Error("Manifest V3 is required");
if (!manifest.permissions.includes("activeTab") || !manifest.permissions.includes("scripting")) throw new Error("Least-privilege permissions missing");
if (manifest.permissions.includes("<all_urls>")) throw new Error("Broad host permission is not allowed");
if (!manifest.host_permissions?.includes("https://api.openai.com/*")) throw new Error("Default provider host permission is missing");
console.log(`Manifest OK: ${manifest.name} ${manifest.version}`);
