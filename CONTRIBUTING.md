# Contributing

Thank you for helping improve Chrome AI Form Filler.

## Before opening an issue

- Search existing issues and discussions.
- Reproduce the problem with synthetic data.
- Record the extension version, Chrome version, operating system, provider, and model status.
- Remove API keys, cookies, emails, URLs with identifiers, and personal data from evidence.

## Before opening a pull request

1. Create a focused branch from main.
2. Explain the user outcome and security impact.
3. Add or update tests for behavior changes.
4. Update the relevant documentation and changelog.
5. Run the complete verification commands.
6. Confirm that no secrets or real form data are included.

    npm ci
    npm test
    npm run check
    npm run security-check
    npm audit --omit=dev
    npm run build

## Pull request checklist

- [ ] The change is limited to the stated purpose.
- [ ] Sensitive fields remain excluded by default.
- [ ] External provider behavior is documented.
- [ ] WebAI unavailable, downloadable, and downloading states are handled.
- [ ] Preview and explicit apply confirmation are preserved.
- [ ] Tests cover the changed path.
- [ ] Documentation and changelog are updated.
- [ ] No API key, cookie, personal data, or real form appears in the diff.

## Development principles

- Prefer least privilege.
- Treat page content and model output as untrusted.
- Keep provider adapters behind the shared contract.
- Keep local generation deterministic in tests.
- Do not add automatic submission.
- Use accessible labels, focus states, and plain-language errors.

## Commit messages

Use concise English imperative messages, for example:

    feat: add provider availability status
    fix: reject plans for uninspected fields
    docs: explain Chrome WebAI recovery steps
    test: cover select field application

## Review expectations

Every change should receive a code review before merge. Changes involving permissions, external network calls, data handling, or release automation require an explicit security review.
