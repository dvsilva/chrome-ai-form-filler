# Chrome WebAI setup and troubleshooting

This guide explains how to use the local WebAI provider in Chrome Extensions and how to recover from the most common model and filling errors.

![WebAI troubleshooting decision path](assets/troubleshooting.svg)

## What WebAI means here

The WebAI provider is Chrome's built-in Prompt API, exposed as LanguageModel. It uses Chrome's on-device foundation model when the browser reports that the model is available.

It is not a remote WebAI account and it does not require an API key. Chrome may download model files on the first use. The extension does not control the model directory or the hardware eligibility decision.

The official Chrome documentation is available at:

https://developer.chrome.com/docs/ai/prompt-api

## Requirements

- Chrome 138 or newer.
- Desktop Chrome on Windows 10/11, macOS 13+, Linux, or supported ChromeOS hardware.
- At least 22 GB of free space on the volume containing the Chrome profile.
- Either more than 4 GB of GPU VRAM, or at least 16 GB of RAM and 4 CPU cores.
- An unmetered connection for the initial model download.
- A user gesture such as clicking Generate values.

The exact model size and hardware policy can change with Chrome updates. Chrome may remove and redownload a model if storage becomes constrained.

## Installation checklist

1. Open chrome://version and confirm Chrome 138 or newer.
2. Open chrome://extensions.
3. Enable Developer mode.
4. Choose Load unpacked.
5. Select the extracted extension root or the repository dist directory. The selected folder must contain manifest.json directly.
6. Click Reload after every local build.
7. Open the extension Options page.
8. Select WebAI - Chrome local.

Do not load the repository root if manifest.json is inside dist. Do not load a ZIP file directly.

## How to confirm the model was downloaded

There are three useful signals:

1. The extension Options page says WebAI ready for local use.
2. During the first generation, the popup shows download status such as Downloading local model: 42%.
3. chrome://on-device-internals no longer reports a model path or availability error.

The model is not guaranteed to download just because the extension is installed. The first user interaction with Generate values starts the model lifecycle.

## Availability states

| State | Meaning | User action |
| --- | --- | --- |
| available | The model can create a session now. | Generate values. |
| downloadable | Chrome needs to download model files. | Keep the popup open and click Generate values. |
| downloading | Chrome is downloading model files. | Wait for completion and do not close Chrome. |
| unavailable | The device, profile, requested options, or Chrome policy cannot use the model. | Inspect requirements and use Faker/OpenRouter as a fallback. |

## Error recovery

### LanguageModel is unavailable

Symptoms:

- The Options page says WebAI is unavailable.
- The popup reports that Chrome 138+ and Prompt API are required.

Steps:

1. Update Chrome at chrome://settings/help.
2. Reload the unpacked extension at chrome://extensions.
3. Close and reopen the extension popup.
4. Check whether Chrome is managed by an organization.
5. Verify that the extension was loaded from the current dist directory.
6. Try the same operation in a fresh Chrome profile if policy restrictions are suspected.

### Unable to get default model path

Symptoms:

- chrome://on-device-internals displays Unable to get default model path.
- The extension never reaches WebAI ready.
- No download progress appears.

This is a Chrome model-service initialization error, not an API-key error.

Recovery:

1. Close all Chrome windows.
2. Reopen Chrome and wait one minute before starting the extension.
3. Check free space on the Chrome profile volume.
4. Confirm that the device meets Chrome's hardware requirements.
5. Open chrome://on-device-internals again.
6. Reload the extension and trigger Generate values from a user click.
7. If the error persists, use Faker local or configure OpenRouter while collecting a redacted Chrome version and error screenshot.

Do not delete Chrome profile data as a first response. Do not paste real form data into diagnostics.

### The model is downloadable but no progress appears

Possible causes:

- An old unpacked extension copy is still loaded.
- The popup was closed before the download started.
- Chrome did not receive a user activation.
- A metered, blocked, or interrupted connection stopped the download.

Recovery:

1. Reload the extension.
2. Open the popup from the toolbar.
3. Click Generate values directly.
4. Keep the popup open.
5. Check the message area and chrome://on-device-internals.

### The preview is filled but the page is unchanged

The preview is intentionally non-destructive. A generated plan does not change the page.

Use this sequence:

1. Inspect page.
2. Select fields.
3. Generate values.
4. Review the preview.
5. Click Continue: confirm application.
6. Click Apply values now.

If the result says zero fields applied:

- return to step 01;
- inspect the current page again;
- do not use a plan captured from a different page version;
- confirm that fields are not disabled or read-only;
- verify that the page did not navigate or reload while the popup was open.

### Values are generated but confidence is 0%

Confidence is model metadata, not a permission or application gate. A value with zero confidence must still be reviewed by the user. Edit the value or switch to Faker local when deterministic typed data is preferred.

### WebAI is unavailable on this machine

Choose one of these explicit fallbacks:

- Faker local for offline, synthetic, deterministic test data.
- OpenRouter for a configured external model.
- OpenAI for an official API model.

External providers may receive selected field descriptors and the instruction. Do not use them with real personal or regulated data.

## Diagnostic evidence

A safe support report should contain:

- extension version;
- Chrome version;
- operating system;
- provider and model selection;
- exact availability state;
- redacted error text;
- whether Faker local works;
- whether a synthetic fixture works.

Never attach:

- API keys;
- cookies;
- profile directories;
- screenshots containing real names, emails, IDs, or form values;
- full page HTML from a production system.

## Reference

- Chrome Prompt API: https://developer.chrome.com/docs/ai/prompt-api
- Chrome built-in AI setup: https://developer.chrome.com/docs/ai/get-started
- Project data handling: DATA-HANDLING.md
- Project privacy notice: ../PRIVACY.md
- Security reporting: ../SECURITY.md
