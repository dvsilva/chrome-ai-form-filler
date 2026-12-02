# Local build 0.3.0

- Target: `dvsilva/chrome-ai-form-filler`, private GitHub repository.
- Version: `0.3.0` / local build; no remote release created in this execution.
- Artifact: `chrome-ai-form-filler-v0.3.0-local.zip`, containing the built `dist/` unpacked-extension directory and WebAI-enabled manifest.
- Build command: `npm run build`.
- Verification: `npm test` (10 passing), `npm run check` (Manifest V3, Chrome 138, provider permissions, and icon checks passing), `npm audit --omit=dev` (0 vulnerabilities), source `node --check` (all files passing).
- Smoke test: built manifest and all bundled entry points generated successfully; Chrome headless rendered `fixtures/basic-form.html` with the expected controls. Manual Chrome acceptance passed on `http://127.0.0.1:8765/fixtures/basic-form.html`: the extension detected 5 safe fields, excluded the password field, generated 5 Faker values, applied them, and left the submit button untouched.
- Rollback owner: repository owner; remove the release/tag or load the previous known-good unpacked artifact.
- Availability evidence: local `dist/` folder and `.tmp/chrome-ai-form-filler-v0.3.0-local.zip` generated and verified; no remote release was published.
- Local artifact path: `.tmp/chrome-ai-form-filler-v0.3.0-local.zip`
