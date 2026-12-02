# Launch announcement draft

## Short version

Chrome AI Form Filler is an open-source Manifest V3 extension for creating coherent synthetic test data in visible web forms.

Inspect the page, generate a proposal with Chrome WebAI or Faker, review every value, and apply only after explicit confirmation. Passwords and sensitive-looking fields are excluded by default, and the extension never submits the form automatically.

WebAI runs locally when Chrome's Prompt API is available. OpenRouter and OpenAI remain configurable alternatives for users who choose an external provider.

Project: https://github.com/dvsilva/chrome-ai-form-filler

## Longer version

Form testing often needs realistic-looking data, but filling a form should not mean giving up control or privacy. Chrome AI Form Filler keeps the workflow visible:

1. Inspect safe fields.
2. Generate typed synthetic values.
3. Review and edit the proposal.
4. Confirm application without submitting the form.

The project includes a WebAI setup and recovery guide for Chrome model download states, including the default model path error. It also includes a Faker fallback, provider adapters, strict response validation, security policy, privacy notice, threat model, CI, CodeQL, and release checks.

Please use synthetic data when reporting issues. Never share API keys, cookies, or real form values.
