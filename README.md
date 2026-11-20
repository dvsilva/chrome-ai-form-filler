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

The first slice will target locally loaded unpacked extensions in Chrome. Provider credentials, supported providers, allowed origins, and submission behavior remain discovery decisions.

## Development

The build and test commands will be added after the runtime and implementation stack are selected. Until then, the source examples are kept as read-only references:

- `F:\code\IA-Reuse\chrome-hgestion-autofill`
- `F:\code\oceanica-workspace\oceanica-code-prj\chrome-extension\oceanica-auto-workflow`

## Safety boundary

The extension must not submit forms automatically in the initial slice. It must exclude passwords, hidden inputs, files, and sensitive page content unless the user explicitly includes them. Provider requests and stored configuration need a documented data-handling policy before implementation.
