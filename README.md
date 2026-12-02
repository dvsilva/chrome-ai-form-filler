<div align="center">
  <img src="public/icons/icon-128.png" width="96" height="96" alt="Chrome AI Form Filler icon">
  <h1>Chrome AI Form Filler</h1>
  <p><strong>Turn any visible web form into a reviewed, coherent completion plan.</strong></p>
  <p>Chrome Manifest V3 · WebAI local · OpenRouter · OpenAI · Faker.js</p>
  <p>
    <a href="https://github.com/dvsilva/chrome-ai-form-filler/releases/latest">Latest release</a>
    · <a href="https://github.com/dvsilva/chrome-ai-form-filler/releases/download/v0.2.4/chrome-ai-form-filler-v0.2.4.zip">Latest published release</a>
    · <a href="docs/USER-GUIDE.md">User guide</a>
  </p>
</div>

![Chrome AI Form Filler workflow](docs/assets/webai-flow.svg)

> A safety-first Chrome extension for QA, test data, and repetitive form completion. Inspect fields, generate a proposal, review every value, and apply only when you are ready.

## Why this exists

Form filling should be fast without becoming opaque. Chrome AI Form Filler keeps the decision in the user's hands:

```text
Inspect → Generate → Review → Apply
```

The extension excludes passwords and other sensitive controls by default, shows the source of every value, and never submits the form automatically.

## Highlights

| Capability | What it does |
| --- | --- |
| Safe inspection | Reads visible `input`, `textarea`, and `select` controls from the active tab. |
| AI providers | Supports OpenRouter, OpenAI, and any OpenAI-compatible custom endpoint. |
| WebAI local | Uses Chrome's built-in `LanguageModel` / Prompt API without an API key or cloud request. |
| Free models | Uses OpenRouter's `openrouter/free` router by default. |
| Local generation | Uses typed `@faker-js/faker` generators when no API key is configured or local mode is preferred. |
| Reviewable output | Gives every field an editable preview before touching the page. |
| Repeatable plans | Saves reviewed plans locally so the same values can be loaded and applied again without regenerating. |
| Provenance | Labels values as `AI`, `Faker local`, or `Edited by you`. |
| Browser-safe apply | Dispatches input/change events and never submits the form. |
| Least privilege | Uses `activeTab`, `scripting`, and narrow provider host permissions instead of `<all_urls>`. |

## Install the released extension

1. Download [`chrome-ai-form-filler-v0.2.4.zip`](https://github.com/dvsilva/chrome-ai-form-filler/releases/download/v0.2.4/chrome-ai-form-filler-v0.2.4.zip).
2. Extract the archive to a local folder.
3. Open `chrome://extensions` in Chrome.
4. Enable **Developer mode**.
5. Select **Load unpacked** and choose the extracted folder.
6. Pin the extension and open it on an HTTP(S) page containing a form.

## Install the local WebAI build

The current WebAI build is published locally at `.tmp/chrome-ai-form-filler-v0.3.1-local.zip`. Extract it, then use **Load unpacked** with the extracted `dist` contents. Alternatively, load `F:\\code\\chrome-ai-form-filler\\dist` directly while developing.

Chrome 138 or newer is required for the built-in WebAI provider. The public GitHub release remains `v0.2.4` until the WebAI build is intentionally promoted to a remote release.

## Configure a provider

Open the extension settings from the gear button or **Configurar IA**.

### WebAI local — recommended

WebAI uses Chrome's built-in Prompt API and the on-device model. It is the default provider in `0.3.1`.

1. Use Chrome 138 or newer.
2. Select **WebAI · Chrome local**.
3. Confirm the status shown in the settings page.
4. On the first generation, Chrome may download the local model. Keep the popup open until generation finishes.

No API key, endpoint, or external provider account is required. Hardware, storage, model-download, and browser availability requirements are controlled by Chrome. If WebAI is unavailable, choose OpenRouter or OpenAI in the same settings page.

If WebAI shows no progress or reports an error, follow the [Chrome WebAI troubleshooting guide](docs/WEB-AI-CHROME-TROUBLESHOOTING.md). It covers Chrome version checks, model download states, the default model path error, stale unpacked builds, and safe fallbacks.

### OpenRouter

1. Select **OpenRouter**.
2. Paste an OpenRouter API key into the local settings page.
3. Keep `openrouter/free` to let OpenRouter choose an available free model, or select a listed model.
4. For another model, choose **Outro model ID…** and enter its model ID.
5. Save, then return to the popup.

OpenRouter free models are rate-limited and their availability changes over time. The extension does not promise a specific free model; it sends the selected model ID to OpenRouter.

### OpenAI or another compatible service

Select **OpenAI** for the official endpoint, or **Outro endpoint compatível** for a service that implements the OpenAI Chat Completions contract. Custom endpoints also need a matching host permission in `public/manifest.json` before a production build can call them.

## Use the four-step flow

1. **Inspect** — read the visible safe controls on the active tab.
2. **Generate** — choose local Faker generation or let the configured provider prepare a plan.
3. **Review** — edit values, save the plan if it will be reused, and verify the provenance badge beside each field.
4. **Apply** — confirm once more; the page changes, but its form is not submitted.

Saved plans appear in **Repetir processo**. Inspect the current page first, then load a saved plan. The extension validates field identity before allowing it to be applied.

The step tabs unlock progressively. Completed steps remain available so you can move back without losing the current proposal.

## Local development

Requirements: Node.js 20+ and npm.

```powershell
npm install
npm test
npm run check
npm run security-check
npm run build
```

Load the generated `dist/` directory as an unpacked extension. The fixture at [`fixtures/basic-form.html`](fixtures/basic-form.html) is useful for a safe local smoke test.

## Architecture at a glance

```text
Popup UI
  ├─ inspect → service worker → activeTab + scripting → field descriptors
  ├─ generate → provider adapter or local Faker → validated plan
  ├─ review → editable values + provenance
  └─ apply → service worker → framework-compatible DOM events
```

The provider registry lives in `src/shared/providers.js`; request behavior lives in `src/shared/provider.js`. The browser flow stays provider-neutral.

Read the detailed [provider architecture](docs/PROVIDER-ARCHITECTURE.md) before adding another model vendor.

## Privacy and safety boundary

- Password, hidden, file, and sensitive-marker controls are excluded by default.
- Only selected field metadata and the user's instruction are sent to an external provider.
- API keys are stored in `chrome.storage.local` and are never written into the page.
- AI output is parsed and validated against inspected field IDs before it can reach the page.
- The extension does not submit forms automatically.
- Synthetic values are visibly identified as local Faker output or AI output.

Read the complete [data-handling guide](docs/DATA-HANDLING.md) before using an external provider with real data.

## Documentation map

![Provider-neutral architecture](docs/assets/architecture.svg)

- [User guide](docs/USER-GUIDE.md) — installation, configuration, and daily workflow.
- [Chrome WebAI troubleshooting](docs/WEB-AI-CHROME-TROUBLESHOOTING.md) — model setup, download status, and recovery tutorial.
- [Data handling](docs/DATA-HANDLING.md) — what stays local, what may leave the browser, and operational guardrails.
- [Privacy notice](PRIVACY.md) — data lifecycle and provider boundaries.
- [Security policy](SECURITY.md) — private vulnerability reporting and release checks.
- [Threat model](docs/THREAT-MODEL.md) — assets, trust boundaries, threats, and residual risks.
- [Contributing](CONTRIBUTING.md) — development, testing, review, and evidence expectations.
- [Release readiness](docs/RELEASE-READINESS.md) — public repository and release gate.
- [Launch checklist](docs/LAUNCH-CHECKLIST.md) — repository, release, and announcement steps.
- [Announcement draft](docs/ANNOUNCEMENT.md) — shareable project introduction.
- [MVP specification](docs/MVP-SPECIFICATION.md) — behavior and acceptance criteria.
- [Provider architecture](docs/PROVIDER-ARCHITECTURE.md) — adapter contract and extension points.
- [Release record](docs/release.md) — verification evidence for the published artifact.
- [Project work item](docs/work/2026-11-20-1200-chrome-ai-form-filler/request.md) — decisions, evidence, and handoff state.

## Release

Current local build: **v0.3.1**

The previous public artifact remains available as **v0.2.4** until the WebAI build is intentionally published as a remote release.

- [GitHub repository](https://github.com/dvsilva/chrome-ai-form-filler)
- [Release page](https://github.com/dvsilva/chrome-ai-form-filler/releases/tag/v0.2.4)
- [Download ZIP](https://github.com/dvsilva/chrome-ai-form-filler/releases/download/v0.2.4/chrome-ai-form-filler-v0.2.4.zip)

## License

This project is released under the [MIT License](LICENSE).
