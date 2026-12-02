# Threat model

## Assets

- API keys stored in extension storage.
- Field descriptors read from the active page.
- Generated synthetic values and saved plans.
- User trust that no form is submitted automatically.
- Extension build and release artifacts.

## Trust boundaries

1. The active web page is untrusted.
2. The language model output is untrusted.
3. External provider infrastructure is outside project control.
4. The extension popup, options page, and service worker are extension-owned.
5. Saved plans are local user data but may contain values that look real.

## Threats and controls

| Threat | Impact | Controls | Verification |
| --- | --- | --- | --- |
| Prompt injection in page text | Incorrect or unsafe generated values | Treat descriptors as data; fixed system prompt; validate response IDs | Prompt tests |
| Model returns an unknown field | Wrong control is modified | Reject IDs not present in inspected fields | Prompt validation test |
| Sensitive field is inspected | Data exposure or unsafe fill | Sensitive-marker filter; password/file/hidden exclusion | Inspection tests |
| External provider receives real data | Privacy loss | Explicit provider selection; privacy documentation; descriptors only | Provider contract review |
| Extension can reach an unnecessary provider host | Excessive network access | External hosts are optional and requested per configured HTTPS endpoint | Manifest check and settings flow |
| API key leaks into page | Credential compromise | Key stays in storage and service-worker request headers | Code review and secret scan |
| Page reloads before apply | Wrong or missing application | Re-inspect before apply; report zero applied | Apply status and manual test |
| Extension submits form | External side effect | No submit call; explicit apply only | Source check and fixture test |
| Compromised dependency | Supply-chain risk | Lockfile, npm audit, CI, dependency review | CI security job |
| Malicious release artifact | Users install altered code | Tagged releases, checksums, CI artifact, review gate | Release checklist |
| Saved plan contains personal data | Local data leakage | Synthetic-data warning, delete control, privacy documentation | User guide |

## Residual risks

- Heuristics cannot identify every sensitive field.
- External providers may log data according to their own policies.
- Framework-specific controlled inputs may reject synthetic DOM events.
- Chrome WebAI availability depends on browser policy and hardware.
- A user can intentionally select and apply an unsafe value after review.

The extension must communicate these residual risks rather than claim complete protection.
