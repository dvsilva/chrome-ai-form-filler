# Public release readiness

## Current state

The repository is prepared on the codex/webai-local branch for a maintainer-reviewed public release. Repository visibility, merge, and Chrome Web Store publication remain human-controlled gates.

## Required before opening the repository

- [ ] Confirm the copyright holder and MIT license.
- [ ] Confirm the public repository has no private references, credentials, profile paths, or personal data.
- [ ] Run secret scanning on the complete Git history.
- [ ] Review the permissions and optional provider network access.
- [ ] Review SECURITY.md and the private reporting channel.
- [ ] Review PRIVACY.md against the shipped behavior.
- [ ] Confirm screenshots use synthetic fixtures.
- [ ] Confirm the release ZIP contains only the built extension.
- [ ] Confirm all documentation links resolve.
- [ ] Confirm the GitHub default branch and branch protection policy.

## Verification gate

    npm ci
    npm test
    npm run check
    npm run security-check
    npm audit --omit=dev
    npm run build

Then inspect:

- dist/manifest.json;
- dist/popup.html;
- dist/options.html;
- generated JavaScript bundles;
- the ZIP file listing;
- a synthetic form acceptance run.

## Release artifact

The release artifact must include:

- manifest.json at the archive root;
- the four PNG icon sizes;
- popup and options assets;
- bundled service worker;
- no source secrets;
- no local profile data;
- a SHA-256 checksum.

## Human gates

Do not merge, change repository visibility, publish a GitHub release, or submit to the Chrome Web Store without the repository owner confirming the final artifact and privacy/security text.
