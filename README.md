# Chrome AI Form Filler

Chrome Manifest V3 extension that inspects a web form, prepares a structured prompt for a configured AI provider, and uses the validated response to fill compatible fields with the user's confirmation.

## Project status

This repository is in project initialization and discovery. The extension implementation has not started yet.

## Planned first slice

1. Detect visible, editable form controls without collecting passwords or hidden fields by default.
2. Let the user configure an AI provider and prompt policy locally.
3. Show the extracted field context and generated prompt before sending it.
4. Validate the AI response against a strict field/value schema.
5. Preview proposed values and fill only after explicit user confirmation.

The proposed generation model is hybrid: the AI classifies a field into a typed generation intent and constraints, while a local Faker-style adapter (candidate: `@faker-js/faker`) generates synthetic values. This keeps common data types deterministic and reduces the need to send real personal data to the provider. The package and supported type vocabulary will be selected during specification.

The first slice targets a locally loaded unpacked extension in Chrome and ships an OpenAI-compatible provider adapter. The default host permission is limited to `https://api.openai.com/*`; other compatible endpoints need a deliberate permission change before use.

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

## Safety boundary

The extension must not submit forms automatically in the initial slice. It must exclude passwords, hidden inputs, files, and sensitive page content unless the user explicitly includes them. Provider requests and stored configuration need a documented data-handling policy before implementation.
