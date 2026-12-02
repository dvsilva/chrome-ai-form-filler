# Data handling and safety

Chrome AI Form Filler is a local browser extension. Its external data boundary is the configured AI provider request.

## Data that stays local

- Provider ID, endpoint, model, API key, default instruction, and local-generation preference are stored in `chrome.storage.local`.
- Saved plans, including reviewed synthetic values and non-sensitive field descriptors, are stored in `chrome.storage.local` and never sent to an AI provider.
- The editable proposal remains in the popup until the popup is closed.
- Faker-generated values are created in the extension runtime.
- WebAI prompts, field descriptors, generated output, and form application stay inside Chrome when the WebAI provider is selected.
- The extension does not maintain a remote account, analytics pipeline, or application database.

## Data that may leave the browser

WebAI is the local path: Chrome's built-in Prompt API runs the model on-device and does not send the form context to an external AI provider. Chrome may download model weights during setup; that is separate from sending the user's form data for inference.

If the model cannot be initialized, follow [Chrome WebAI setup and troubleshooting](WEB-AI-CHROME-TROUBLESHOOTING.md) before changing browser profile data or collecting diagnostics.

When a provider key is configured and local generation is not selected for a generator-backed field, the extension sends:

- The user's instruction.
- Selected field descriptors: ID, label, name, type, kind, required state, current-value flag, and select options.
- The provider's system prompt and requested response schema.

The extension does not intentionally send field values during inspection. Page content is treated as untrusted input and is not allowed to override the system prompt. Users remain responsible for deciding whether the selected labels, names, options, and instruction contain personal, confidential, or regulated information.

## Sensitive-field boundary

The inspector excludes password, hidden, file, and sensitive-marker controls by default. It also excludes disabled and read-only fields from application. This is a defensive default, not a guarantee that every site-specific sensitive label will be detected.

## Provider considerations

OpenRouter and OpenAI are external services. Their retention, logging, rate limits, and model-provider routing policies are controlled by their current terms and settings. Review the applicable provider policy before using the extension with real personal data.

The recommended QA workflow uses synthetic data and local Faker generation. The extension labels provenance so an operator can distinguish local synthetic data, AI output, and manual edits.

## Browser permissions

- `activeTab`: temporary access to the user-invoked active tab.
- `scripting`: bounded inspection and apply functions.
- `storage`: local provider settings.
- `https://api.openai.com/*` and `https://openrouter.ai/*`: built-in provider requests.
- `minimum_chrome_version: 138`: required by the WebAI Prompt API path.

There is no `<all_urls>` permission, persistent content script, automatic submit action, or background page scanner.

## Operational guardrails

1. Use the fixture or a staging form for initial testing.
2. Keep passwords and real secrets out of target forms during evaluation.
3. Review every proposal before applying it.
4. Verify the final apply count and confirm that the page did not submit.
5. Treat provider API keys as credentials: do not commit them, place them in page fields, or paste them into issue reports.
