# Chrome AI Form Filler

Chrome Manifest V3 extension that inspects a web form, prepares a structured prompt for a configured AI provider, and uses the validated response to fill compatible fields with the user's confirmation.

## Project status

The `0.2.0` MVP is implemented and published as an unpacked Chrome extension.

## Planned first slice

1. Detect visible, editable form controls without collecting passwords or hidden fields by default.
2. Let the user choose an AI provider, model, endpoint, and prompt policy locally.
3. Show the extracted field context and generated prompt before sending it.
4. Validate the AI response against a strict field/value schema.
5. Preview proposed values and fill only after explicit user confirmation.

The proposed generation model is hybrid: the AI classifies a field into a typed generation intent and constraints, while a local Faker-style adapter (candidate: `@faker-js/faker`) generates synthetic values. This keeps common data types deterministic and reduces the need to send real personal data to the provider. The package and supported type vocabulary will be selected during specification.

The extension ships explicit provider adapters for OpenRouter and OpenAI, plus a custom OpenAI-compatible endpoint option. OpenRouter defaults to `openrouter/free`, which routes requests to an available free model. Free model availability and rate limits are controlled by OpenRouter.

## Development

Install dependencies and build the unpacked extension:

```powershell
npm install
npm test
npm run check
npm run build
```

Load `dist/` from `chrome://extensions` with Developer mode enabled. Configure the provider from the extension options, or leave the key empty to use local synthetic generation. The source examples are kept as read-only references:

- `F:\code\IA-Reuse\chrome-hgestion-autofill`
- `F:\code\oceanica-workspace\oceanica-code-prj\chrome-extension\oceanica-auto-workflow`

### OpenRouter setup

1. Open the extension options and select **OpenRouter**.
2. Create an API key in your OpenRouter account and paste it into the local settings form.
3. Keep `openrouter/free` to let OpenRouter choose an available free model, or select a listed model / enter any supported model ID.
4. Save the settings and use the normal inspect → generate → review → apply flow.

OpenRouter uses the OpenAI-compatible Chat Completions endpoint. The extension sends only the selected field metadata and instruction. Do not use the provider mode with secrets or personal data that you do not want to transmit to that provider.

## Safety boundary

The extension must not submit forms automatically in the initial slice. It must exclude passwords, hidden inputs, files, and sensitive page content unless the user explicitly includes them. Provider requests and stored configuration need a documented data-handling policy before implementation.
