import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.cwd());
const manifest = JSON.parse(await readFile(resolve(root, "public/manifest.json"), "utf8"));
const tracked = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" })
  .split(/\r?\n/)
  .filter(Boolean)
  .filter((file) => !file.startsWith("dist/") && !file.startsWith(".tmp/"));

const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /(?:sk|rk)-[A-Za-z0-9_-]{20,}/,
  /sk-or-v1-[A-Za-z0-9_-]{20,}/,
  /AIza[0-9A-Za-z_-]{20,}/,
  /gh[pousr]_[A-Za-z0-9_]{20,}/,
  /xox[baprs]-[A-Za-z0-9-]{20,}/
];

for (const file of tracked) {
  const contents = await readFile(resolve(root, file), "utf8");
  if (secretPatterns.some((pattern) => pattern.test(contents))) {
    throw new Error("Potential secret found in tracked file: " + file);
  }
}

if (manifest.permissions?.includes("<all_urls>")) throw new Error("Broad <all_urls> permission is forbidden");
if (manifest.web_accessible_resources?.length) throw new Error("Unexpected web-accessible resources");
if (manifest.content_scripts?.length) throw new Error("Persistent content scripts require a security review");
if (!manifest.permissions?.includes("activeTab")) throw new Error("activeTab permission is required for user-triggered inspection");
if (!manifest.permissions?.includes("scripting")) throw new Error("scripting permission is required for bounded inspection/apply");

const sourceFiles = tracked.filter((file) => file.startsWith("src/") && file.endsWith(".js"));
for (const file of sourceFiles) {
  const contents = await readFile(resolve(root, file), "utf8");
  if (/\beval\s*\(|new Function\s*\(/.test(contents)) throw new Error("Dynamic code execution found in " + file);
}

console.log("Security checks passed: no tracked secret pattern, broad permission, persistent content script, or dynamic code execution found.");
