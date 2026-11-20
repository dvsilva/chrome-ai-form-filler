# Release 0.1.0

- Target: `dvsilva/chrome-ai-form-filler`, private GitHub repository.
- Version: `0.1.0` / tag `v0.1.0`.
- Artifact: `chrome-ai-form-filler-v0.1.0.zip`, containing the built `dist/` unpacked-extension directory.
- Build command: `npm run build`.
- Verification: `npm test` (6 passing), `npm run check` (Manifest V3 and permission checks passing), `npm audit --omit=dev` (0 vulnerabilities), source `node --check` (all files passing).
- Smoke test: built manifest and all bundled entry points generated successfully; Chrome headless rendered `fixtures/basic-form.html` with the expected controls. Live popup interaction remains a manual follow-up because `chrome-devtools` is unavailable and the CUA browser inspection was stopped by the Windows URL-confidence guard.
- Rollback owner: repository owner; remove the release/tag or load the previous known-good unpacked artifact.
- Availability evidence: GitHub `main` push and release asset URL recorded after publication.
- Release URL: https://github.com/dvsilva/chrome-ai-form-filler/releases/tag/v0.1.0
- Artifact URL: https://github.com/dvsilva/chrome-ai-form-filler/releases/download/v0.1.0/chrome-ai-form-filler-v0.1.0.zip
