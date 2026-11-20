# Work Item: Chrome AI Form Filler Project Initialization

## State

`BLOCKED`

## Request

Create an independent Chrome extension project that reads fields from the active page, asks a configured AI for a coherent completion plan, and fills the form based on validated results.

## Scope approved for initialization

- New independent project at `F:\code\chrome-ai-form-filler`.
- Local Git history and project-owned README/documentation.
- Read-only inspection of the two supplied Chrome extension examples.
- No GitHub repository creation, remote configuration, push, or product implementation in this gate.

## Discovery decisions and assumptions

- MVP is popup-driven and user-triggered.
- The first slice excludes automatic form submission and sensitive fields by default.
- The AI contract must be structured JSON and validated before any field is changed.
- A preview and explicit user confirmation are required before applying values.
- Start with least-privilege browser access; `<all_urls>` is not justified yet.
- Proposed typed-generation design: the AI maps a field to a safe generation intent and constraints; a local adapter backed by a Faker-style library generates the value and applies deterministic seeding when tests need reproducibility.
- The provider, credential strategy, target domains, control matrix, overwrite policy, build/test stack, and exact Faker package/version remain open decisions.

## Evidence and outputs

- [Project README](../../README.md)
- [Initial understanding package](../../agents/PROJECT-INITIAL-UNDERSTANDING.md)
- Reference: `F:\code\IA-Reuse\chrome-hgestion-autofill`
- Reference: `F:\code\oceanica-workspace\oceanica-code-prj\chrome-extension\oceanica-auto-workflow`

## Verification

- Target existence and inventory checked with PowerShell.
- Reference files listed with `rg --files`.
- Reference manifests parsed successfully as JSON.
- Reference JavaScript syntax checked with `node --check`.
- Available local tools observed: Node `v24.15.0`, npm `11.12.1`, Git `2.54.0.windows.1`.
- No project build/test command exists yet.

## Risks and blockers

- External AI requests may expose page data or credentials.
- Page content can contain prompt-injection instructions.
- Incorrect or stale AI results can target the wrong field.
- A confirmed GitHub remote is unavailable, so remote persistence is blocked. Unblock by providing an authorized GitHub repository/remote or explicitly accepting local-only persistence for this gate.
- Generated data must remain clearly synthetic and must not be mistaken for user-provided facts.

## Handoff

- Accountable next owner: Product Analyst with Architect support.
- Next gate after unblock: `SPECIFICATION`.
- Unblock conditions: provide an authorized GitHub remote (or record explicit local-only exception), then record provider/credential/data boundary, domain scope, supported field types, overwrite/confirmation behavior, typed-generation vocabulary, strict schemas, and fixture-based acceptance scenarios.
