# User guide

## Install

Use the ZIP attached to the [latest release](https://github.com/dvsilva/chrome-ai-form-filler/releases/latest), extract it, and load the extracted directory from `chrome://extensions` with Developer mode enabled.

The extension is intentionally distributed as an unpacked build for the current MVP. It does not require a backend service.

## First setup

Open the popup and select **Configurar IA**.

Choose one of the provider modes:

- **WebAI · Chrome local** — recommended. Uses Chrome's built-in on-device model and needs no API key.
- **OpenRouter** — recommended for trying free models. The default model is `openrouter/free`.
- **OpenAI** — uses the official OpenAI Chat Completions endpoint.
- **Outro endpoint compatível** — accepts a custom endpoint and model ID that follow the OpenAI Chat Completions response shape.

Paste the API key into the settings form and save. The key is stored in `chrome.storage.local` for this extension profile.

WebAI does not use the endpoint or API key fields. Its status reports whether the local Chrome model is ready, downloadable, downloading, or unavailable. The first request can download the model and may require compatible hardware, storage, and network conditions.

For a step-by-step recovery tutorial, including the default model path error, see [Chrome WebAI setup and troubleshooting](WEB-AI-CHROME-TROUBLESHOOTING.md).

External provider permissions are requested only for the supported OpenAI and OpenRouter origins. A custom endpoint requires a reviewed Manifest change before it can be used in a production build.

If no key is provided, enable local generation and the extension will use Faker-based typed generators without sending a request to a provider.

## Filling a form

1. Open the target HTTP(S) page.
2. Open the extension popup.
3. Write an instruction, such as `Generate coherent fictional Brazilian test data`.
4. Select **Inspecionar página**.
5. Choose whether to prefer local Faker generation.
6. Select **Gerar valores**.
7. Review the value, confidence, generator, and provenance badge for every field.
8. Edit any value that needs adjustment. Its badge changes to **Editado por você**.
9. Save the reviewed plan if you want to repeat the same values later.
10. Continue to the final confirmation and select **Aplicar valores selecionados**.

### Repeat a saved plan

Saved plans are stored locally in the extension profile. On a later run, inspect the current page first, choose a plan under **Repetir processo**, and click **Carregar**. The extension matches the saved field descriptors against the current page; if a field changed, it refuses to load the plan instead of applying values to the wrong control.

The extension dispatches input/change/blur events so common frontend frameworks can observe the changes. It never clicks submit and never navigates the page as part of the apply action.

## Supported controls

The inspector currently reads visible `input`, `textarea`, and `select` controls. It excludes hidden and file inputs, passwords, disabled or read-only targets, and controls whose labels or names contain sensitive markers such as token, secret, CVV, card, CPF, SSN, or health-related terms.

## Troubleshooting

### The popup cannot inspect the page

Use an HTTP(S) page and invoke the extension from that tab. Browser-internal pages such as `chrome://extensions` are not available to `activeTab` scripting.

### OpenRouter returns an error

Confirm the API key, model ID, and account limits. Free models are rate-limited and may be temporarily unavailable. Try `openrouter/free` or another currently available model ID.

### The AI response is rejected

The provider must return JSON with a `fields` array containing only the IDs supplied in the prompt. The extension rejects malformed JSON, unknown IDs, duplicate IDs, sensitive targets, and unsupported value types.

### A value is not applied

Check whether the field became disabled or read-only after inspection, or whether a select value does not match one of its options. The popup reports applied and skipped counts after the operation.
