# Changelog

## 0.3.1 — 2026-12-02

### Fixed

- Saved plans now preserve field metadata and can reload plans created by the previous version on the same page.
- Extension version is displayed in the popup header.
- External provider host access is now optional and requested only for the supported HTTPS endpoint.
- Added release CI, CodeQL, Dependabot, secret scanning, security policy, privacy notice, threat model, contribution guide, and public-release checklist.
- Added a visual documentation set and a detailed Chrome WebAI setup and recovery tutorial.

## 0.3.0 — 2026-12-02

### Added

- WebAI provider backed by Chrome's built-in Prompt API (`LanguageModel`).
- Local WebAI model status in the settings page: ready, downloadable, downloading, or unavailable.
- Structured JSON response constraint for WebAI generation.
- WebAI default configuration with no API key or endpoint.
- Chrome 138 minimum version guard for the built-in AI provider.
- Download progress and model initialization errors are now visible during WebAI generation.
- Reviewed plans can be saved locally, reloaded after a fresh inspection, and applied without regenerating.
- AI responses must now contain non-empty values; free-text fields get an explicit mock-value instruction when context is insufficient.

### Changed

- WebAI generation runs from the popup page because Chrome does not expose the Prompt API to service workers.
- OpenRouter and OpenAI remain available as external provider alternatives.
- Apply confirmation now explains that preview values have not changed the page yet and reports when zero fields were applied.

## 0.2.4 — 2026-11-20

### Changed

- Rebuilt the icon as a transparent, flat SVG geometry and regenerated crisp PNG sizes without background or glow.

## 0.2.3 — 2026-11-20

### Changed

- Simplified the extension icon again by removing the sparkle and reducing it to a two-field form mark.

## 0.2.2 — 2026-11-20

### Changed

- Replaced the extension icon with a simpler form mark optimized for small Chrome toolbar sizes.

## 0.2.1 — 2026-11-20

### Changed

- Replaced the decorative run rail with real, keyboard-accessible step tabs.
- Step tabs unlock progressively after inspection, generation, and review.
- Added a dedicated final confirmation step before applying values.
- Added visible provenance badges for AI, local Faker, and user-edited values.

## 0.2.0 — 2026-11-20

### Added

- OpenRouter provider adapter with `openrouter/free` as the default free-model router.
- OpenAI provider adapter and generic custom OpenAI-compatible endpoint option.
- Provider/model configuration interface with curated model choices and custom model IDs.
- Generated extension icon in the Chrome-required 16, 32, 48, and 128 pixel sizes.
- OpenRouter request contract test and expanded provider permission checks.

### Changed

- The default provider is now OpenRouter so a configured key can use free models immediately.
- Manifest and release version advanced to `0.2.0`.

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
