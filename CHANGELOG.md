# Changelog

## 0.1.0 — 2026-11-20

### Added

- Manifest V3 Chrome extension with popup-driven inspect → generate → review → apply flow.
- Safe field inspection that excludes hidden, file, password, and sensitive-marker controls.
- OpenAI-compatible provider configuration with local storage.
- Local typed synthetic data generation backed by `@faker-js/faker` 10.6.0.
- Strict JSON response parsing and field-ID validation.
- Editable preview and explicit apply action with no form submission.
- Deterministic unit tests and a basic HTML fixture.

### Changed

- Added least-privilege permissions: `activeTab`, `scripting`, `storage`, and the default OpenAI API host.

### Fixed

- Preserved field labels and generator provenance in local-generation previews.

Work item: `docs/work/2026-11-20-1200-chrome-ai-form-filler/request.md`
