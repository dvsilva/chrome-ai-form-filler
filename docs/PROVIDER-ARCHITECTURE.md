# Provider architecture

The extension isolates model vendors behind a small provider registry.

## Built-in providers

- `webai`: Chrome built-in Prompt API (`LanguageModel`) with on-device generation and no API key. The call is made from the popup extension page because the Prompt API is not available in service workers.
- `openrouter`: OpenAI-compatible Chat Completions endpoint with `openrouter/free` and curated free model IDs.
- `openai`: official OpenAI Chat Completions endpoint with common model defaults.
- `custom`: user-supplied OpenAI-compatible endpoint and model ID.

The options page writes `providerId`, `endpoint`, `model`, and `apiKey` to `chrome.storage.local`. External providers are called by the service worker; WebAI is called by the popup page because Chrome exposes the Prompt API to extension pages, not Web Workers. The page inspection and form-application flow is provider-neutral.

## Adding another provider

1. Add a provider definition to `src/shared/providers.js` and mark local providers with `local: true`.
2. Add provider-specific headers or body differences to `src/shared/provider.js`.
3. Add any required host permission to `public/manifest.json` and `scripts/check.mjs`.
4. Add an adapter contract test in `test/provider.test.mjs`.
5. Update this document and the README with data-handling and setup notes.

Provider implementations must preserve the response contract: return JSON with a `fields` array, use only inspected field IDs, and never cause an automatic form submission.

External providers are called by the service worker only after the options page requests an optional HTTPS host permission for the supported saved endpoint. WebAI and Faker do not need external host access. Custom endpoints require a reviewed Manifest change before packaging.

## WebAI runtime contract

The WebAI adapter calls `LanguageModel.availability()` with text input/output expectations, creates a session with the prompt system instruction, and calls `session.prompt()` with a JSON Schema `responseConstraint`. It destroys the session in a `finally` block. `unavailable` becomes a user-facing error; `downloadable` and `downloading` are allowed to proceed so Chrome can manage the local model lifecycle.
