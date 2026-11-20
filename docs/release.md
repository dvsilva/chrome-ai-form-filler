# Release 0.2.4

- Target: `dvsilva/chrome-ai-form-filler`, private GitHub repository.
- Version: `0.2.4` / tag `v0.2.4`.
- Artifact: `chrome-ai-form-filler-v0.2.4.zip`, containing the built `dist/` unpacked-extension directory and transparent minimal Chrome icons.
- Build command: `npm run build`.
- Verification: `npm test` (7 passing), `npm run check` (Manifest V3, provider permissions, and icon checks passing), `npm audit --omit=dev` (0 vulnerabilities), source `node --check` (all files passing).
- Smoke test: built manifest and all bundled entry points generated successfully; Chrome headless rendered `fixtures/basic-form.html` with the expected controls. Manual Chrome acceptance passed on `http://127.0.0.1:8765/fixtures/basic-form.html`: the extension detected 5 safe fields, excluded the password field, generated 5 Faker values, applied them, and left the submit button untouched.
- Rollback owner: repository owner; remove the release/tag or load the previous known-good unpacked artifact.
- Availability evidence: GitHub `main` push and release asset URL recorded after publication.
- Release URL: https://github.com/dvsilva/chrome-ai-form-filler/releases/tag/v0.2.4
- Artifact URL: https://github.com/dvsilva/chrome-ai-form-filler/releases/download/v0.2.4/chrome-ai-form-filler-v0.2.4.zip
