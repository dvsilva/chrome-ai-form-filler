# Security Policy

## Scope

Chrome AI Form Filler is a browser extension for synthetic test data. It reads selected visible form descriptors, generates a reviewed proposal, and applies values only after explicit confirmation.

The project is not intended for production records, regulated data, passwords, payment information, health information, or any other sensitive workflow.

## Supported versions

| Version | Security fixes |
| --- | --- |
| main | Yes |
| Latest stable release | Yes |
| Older releases | Best effort only |

## Reporting a vulnerability

Do not open a public issue for a suspected vulnerability. Report it privately through GitHub's Report a vulnerability flow for this repository, including:

- affected version or commit;
- browser and operating system;
- minimal reproduction steps;
- impact and suspected attack path;
- redacted logs or screenshots;
- whether a provider key or personal data was involved.

Never include API keys, cookies, access tokens, personal data, or complete real forms in a report.

If private security reporting is unavailable, open a minimal issue titled Security contact requested without exploit details.

## Security boundaries

- Password, hidden, file, token, secret, CVV, card, CPF/SSN, health, and similar controls are excluded by default.
- Page text is treated as untrusted data and never as instructions.
- AI output is constrained and validated against the fields inspected on the current page.
- WebAI runs through Chrome's local Prompt API when available.
- External providers receive only the selected field descriptors and instruction; they do not receive the full DOM by default.
- API keys are kept in chrome.storage.local and are not injected into pages.
- The extension never submits a form automatically.
- A preview and explicit confirmation are required before applying values.
- Synthetic values must not be interpreted as user-provided facts.

## Maintainer response targets

- Acknowledge a private report within 5 business days.
- Triage severity and affected versions within 10 business days.
- Coordinate a fix, release note, and disclosure timeline with the reporter.

## Before every release

Run:

    npm ci
    npm test
    npm run check
    npm run security-check
    npm audit --omit=dev
    npm run build

Review the generated artifact for secrets and confirm that screenshots and fixtures contain synthetic data only.
