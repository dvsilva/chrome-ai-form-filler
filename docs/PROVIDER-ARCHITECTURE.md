# Provider architecture

The extension isolates model vendors behind a small provider registry.

## Built-in providers

- `openrouter`: OpenAI-compatible Chat Completions endpoint with `openrouter/free` and curated free model IDs.
- `openai`: official OpenAI Chat Completions endpoint with common model defaults.
- `custom`: user-supplied OpenAI-compatible endpoint and model ID.

The options page writes `providerId`, `endpoint`, `model`, and `apiKey` to `chrome.storage.local`. The service worker reads those settings and delegates request details to the provider definition. The page inspection and form-application flow is provider-neutral.

## Adding another provider

1. Add a provider definition to `src/shared/providers.js`.
2. Add provider-specific headers or body differences to `src/shared/provider.js`.
3. Add any required host permission to `public/manifest.json` and `scripts/check.mjs`.
4. Add an adapter contract test in `test/provider.test.mjs`.
5. Update this document and the README with data-handling and setup notes.

Provider implementations must preserve the response contract: return JSON with a `fields` array, use only inspected field IDs, and never cause an automatic form submission.
