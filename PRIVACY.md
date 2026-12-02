# Privacy Notice

## Summary

Chrome AI Form Filler is designed for synthetic test data. It does not submit forms automatically and does not collect analytics by default.

## What the extension reads

After the user starts inspection, the extension reads visible input, textarea, and select controls from the active HTTP(S) page. It keeps field descriptors such as label, name, type, required state, and select options.

Sensitive-looking controls are excluded by default. The extension does not read passwords, files, hidden controls, or the field value for the purpose of generating a plan.

## Provider behavior

### WebAI local

The Chrome Prompt API runs the prompt and generated plan using Chrome's built-in on-device model when the browser reports availability. Form descriptors and generated values stay inside Chrome for inference. Chrome may download model files during setup.

### Faker local

Typed synthetic values are generated in the extension using @faker-js/faker. No network request is needed.

### OpenRouter, OpenAI, and custom endpoints

If the user explicitly selects an external provider and configures a key, the extension sends the selected field descriptors and instruction to the configured endpoint. The extension does not send the complete page DOM by default.

The provider's own privacy, retention, and logging policies apply. Do not use external providers with real personal or regulated data.

External hosts are requested as optional Chrome permissions only when the user saves an external endpoint. WebAI and Faker do not need external host access.

## Local storage

The extension stores provider settings, the API key entered by the user, the default instruction, and saved reviewed plans in chrome.storage.local. Saved plans may contain generated values. Delete saved plans and extension storage before sharing a profile or support artifact.

## User controls

- Choose WebAI local, Faker local, OpenRouter, OpenAI, or a compatible provider.
- Review and edit every generated value.
- Explicitly confirm before applying.
- Delete saved plans.
- Remove the extension to remove its local storage.

## Contact

Report security issues privately using the process in SECURITY.md. Do not include API keys, cookies, or real form values in public issues.
