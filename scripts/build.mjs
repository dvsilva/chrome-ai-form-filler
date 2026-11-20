import { build } from "esbuild";
import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
const root = resolve(process.cwd());
const out = resolve(root, "dist");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(resolve(root, "public/manifest.json"), resolve(out, "manifest.json"));
await cp(resolve(root, "src/popup.html"), resolve(out, "popup.html"));
await cp(resolve(root, "src/popup.css"), resolve(out, "popup.css"));
await cp(resolve(root, "src/options.html"), resolve(out, "options.html"));
await cp(resolve(root, "src/options.css"), resolve(out, "options.css"));
await cp(resolve(root, "public/icons"), resolve(out, "icons"), { recursive: true });
await Promise.all([
  ["src/service-worker.js", "service-worker.js"],
  ["src/popup.js", "popup.js"],
  ["src/options.js", "options.js"]
].map(([entry, outfile]) => build({ entryPoints: [resolve(root, entry)], outfile: resolve(out, outfile), bundle: true, format: "esm", platform: "browser", target: "chrome120", sourcemap: false })));
console.log(`Built ${out}`);
