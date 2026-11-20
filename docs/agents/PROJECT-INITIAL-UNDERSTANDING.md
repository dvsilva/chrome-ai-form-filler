# Initial Understanding Package

> Historical discovery record. The project is now implemented and published as `v0.2.4`; use the [user guide](../USER-GUIDE.md), [data-handling guide](../DATA-HANDLING.md), and [release record](../release.md) for current behavior and evidence.

## Current status

- Independent MV3 extension implemented at `F:\code\chrome-ai-form-filler`.
- Providers: OpenRouter, OpenAI, and custom OpenAI-compatible endpoint.
- Local synthetic generation: `@faker-js/faker` with visible provenance labels.
- Current release: `v0.2.4`, published to `https://github.com/dvsilva/chrome-ai-form-filler`.
- Current gate: `DONE`; the latest release includes the transparent minimal icon and the four-step tab flow.

## Identity and scope

- Project name and absolute path: Chrome AI Form Filler — `F:\code\chrome-ai-form-filler`
- Requested outcome: Create an independent Chrome extension that reads form fields, asks a configured AI provider for coherent values, and fills the form based on the page context.
- Accountable role and next gate: Orchestrator; Discovery must produce an approved product/architecture decision before Specification.
- Scope and non-goals: Initial scope is field inspection, prompt construction, provider configuration, response validation, preview, and user-confirmed filling. Automatic form submission, password harvesting, hidden-field collection, provider credentials in source control, and production publication are out of scope.

## Repository and remote evidence

- Git marker, current branch, dirty state: New directory created for this project; Git initialization is authorized locally. No remote is configured.
- Recent history: No commits existed before initialization.
- Remote URL and normalized GitHub owner/name: None configured; GitHub status not checked because no remote exists.
- GitHub result: not checked.
- Local history decision and commit, if created: Initialized a conservative local history containing only project documentation and `.gitignore`; commit `acd68c3` (`docs: initialize Chrome AI form filler project`). No secrets or generated outputs are included. Push is blocked because no authorized remote exists.

## Observed project map

| Area | Evidence | Classification |
| --- | --- | --- |
| Runtime and package manager | No project manifest exists yet; runtime/stack is a discovery decision. | observed / unknown |
| Application entry point | Planned Chrome Manifest V3 extension; no manifest or source exists yet. | inferred / unknown |
| Tests and checks | No project-specific test command exists yet. Documentation and Git checks are the current baseline. | observed / unknown |
| Documentation and agents | `README.md`, this package, and `.gitignore` created during initialization. | observed |
| CI and release | No workflow, package, remote, or publication configuration exists. | observed / unknown |

## Agent findings

### Product Analyst

- Recommended flow: inspect active tab, show sanitized field descriptors, build a prompt, obtain structured proposals, preview changes, and require explicit apply.
- Exclude passwords, tokens, payment, health, authentication, and other sensitive fields by default; do not send full page HTML.
- Open decisions include provider(s), credential boundary, target domains, overwrite behavior, supported controls, localization, and whether public or regulated forms are in scope.

### Architect

- Recommended boundary: popup UI → service worker orchestration → active-tab inspection/fill adapter → provider-neutral AI adapter → schema validator.
- Use stable generated field IDs in the AI contract, not selectors. Start with user-triggered `activeTab` and `scripting`; avoid `<all_urls>`.
- Proposed data-generation boundary: AI selects a typed generation intent; a local Faker-style generator produces the value. The AI should not invent arbitrary personal data when a deterministic generator can produce it.

### Planner

- First ticket: specify the safe AI form-filling MVP contract, including supported controls, extraction schema, prompt/response schema, privacy policy, permissions, and acceptance scenarios.
- Dependency order: safety/product contract → technical specification → MV3 scaffold → read-only extraction → typed data-generation adapter → provider adapter → validated fill engine → configuration UI → fixture/browser verification.
- First implementation slice should be provider-independent: inspect and display normalized fields, then fill approved fixture values.

### QA/Reviewer

- Required test seams: deterministic local fixtures for standard and framework-controlled fields, dynamic controls, repeated labels, existing values, sensitive controls, iframe/shadow DOM, restricted pages, and provider failures.
- Acceptance must cover extraction, redaction, prompt serialization, typed generation, response validation, framework-compatible assignment, malformed/adversarial content, and explicit confirmation.
- Chrome CLI was unavailable in the discovery environment; no live browser test was run.

## Risks and unknowns

- The target AI provider or providers are not specified.
- Authentication and credential storage are not specified; credentials must not be committed or sent to arbitrary origins.
- The intended form domains and field types are not specified.
- Whether the extension should only fill fields or also submit forms is unresolved; automatic submission is excluded from the first slice.
- Chrome permissions and host permissions need a least-privilege decision.
- AI output can be unsafe, incomplete, or semantically wrong; schema validation and a visible preview are required.
- No implementation runtime, build tool, test runner, or browser evidence environment has been selected.
- No AI provider, typed data-generation library, or Faker version has been selected; `@faker-js/faker` is a candidate, not yet a dependency.
- A confirmed GitHub remote is unavailable, so remote persistence is blocked until one is provided.
- The two example extensions are useful implementation references but are not copied and do not establish this project's requirements.

## Baseline evidence and handoff

- Commands run and results:
  - `Test-Path F:\code\chrome-ai-form-filler`: target was missing before initialization.
  - `rg --files` over the two example directories: confirmed Manifest V3 examples with popup/options/content or service-worker structure.
  - `git -C F:\code\template-software-house status --short --branch`: factory repository has pre-existing dirty changes; it was not modified.
  - `git -C F:\code\IA-Reuse status --short --branch`, `log`, and `remote -v`: source monorepo is clean on `main` with remote `dvsilva/IA-Reuse`.
  - Project-specific executable baseline: no build/test command exists yet; Node and npm are available, but no manifest or package configuration has been selected.
- Evidence locations and redaction status: This file and `README.md`; no credentials, cookies, private keys, or personal data included.
- First recommended ticket: Define the safe AI form-filling MVP contract, including the typed generation vocabulary, provider/credential boundary, sanitized field schema, strict response schema, permission justification, confirmation flow, and fixture scenarios.
- Next owner and exact next gate: Product Analyst with Architect support; move to `SPECIFICATION` only after the provider, data-handling, domain, field-support, overwrite, typed-generation, and no-submit decisions are recorded.
