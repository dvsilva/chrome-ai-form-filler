# MVP Specification

## User flow

1. The user opens a supported HTTP(S) page and the extension popup.
2. The user writes or accepts an instruction and selects **Inspecionar página**.
3. The extension reads visible `input`, `textarea`, and `select` controls from the active tab.
4. Passwords, hidden/file controls, disabled/readonly targets, and names containing sensitive markers are excluded.
5. The user selects **Gerar valores**. With WebAI selected, the popup calls Chrome's local Prompt API. With an external API key, the service worker sends only field descriptors and the instruction to the configured OpenAI-compatible endpoint. Without a key, local Faker generation is used.
6. The popup shows a per-field editable preview with confidence and visible provenance (`AI`, `Faker local`, or `Editado por você`).
7. Progressive step tabs unlock the review and final confirmation stages; the user edits values and selects **Aplicar valores selecionados**.
8. The extension updates the current fields and dispatches framework-compatible events. It never submits the form.

## Provider contract

The provider receives a system prompt that treats page content as untrusted data and requires JSON only:

```json
{
  "fields": [
    {
      "id": "field-0",
      "value": "optional direct value",
      "generator": "internet.email",
      "confidence": 0.92,
      "reason": "short explanation"
    }
  ]
}
```

The extension rejects unknown or duplicated IDs, non-string/non-boolean values, sensitive targets, and malformed JSON. A generator intent is resolved locally through `@faker-js/faker` when local generation is enabled.

Provider adapters currently include:

- WebAI, using Chrome's built-in Prompt API and a constrained JSON response.
- OpenRouter, defaulting to `openrouter/free` and supporting curated free model IDs plus custom model IDs.
- OpenAI, defaulting to `gpt-4o-mini`.
- Custom OpenAI-compatible endpoint for future providers that implement the same Chat Completions contract.

The options page is the provider interface. It owns provider selection, model selection, custom model IDs, endpoint, API key, and local-generation preference. Provider-specific request headers and defaults stay in `src/shared/provider.js` and `src/shared/providers.js` so adding another provider does not change the form workflow.

## Permissions

- `activeTab`: grants page access only after the user invokes the extension.
- `scripting`: runs the bounded inspection and fill functions in the active tab.
- `storage`: stores provider settings locally.
- `https://api.openai.com/*` and `https://openrouter.ai/*`: permit the built-in provider requests. Other endpoints require an explicit manifest permission change.

- `minimum_chrome_version: 138`: required for the stable extension Prompt API integration.

There is no `<all_urls>` permission, no content script running on every page, and no automatic submit capability.

External provider hosts are optional HTTPS permissions requested only when an endpoint is saved. The extension does not request provider network access for WebAI or Faker.

## Acceptance criteria

- A basic fixture detects name, email, phone, date, and textarea fields while excluding the password field.
- The local path creates values using typed Faker generators without an API key.
- A malformed or unknown-field provider response is rejected without touching the page.
- The preview permits editing and review before apply.
- Reviewed plans can be saved locally and reloaded after a fresh page inspection; field identity must match before apply.
- Apply fills selected controls and reports the count; submitting the form is impossible through the MVP UI.
- The manifest parses as MV3 and passes the least-privilege check.
- Unit tests cover generator resolution, prompt construction, fenced JSON parsing, and response validation.
