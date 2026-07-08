# SentinelLingo

SentinelLingo is a privacy-minded selected-text translation extension for Chrome and Microsoft Edge. It uses Manifest V3, activates only after the user clicks the extension icon, and shows translations in a floating panel instead of replacing webpage text.

Current stable version: `0.1.9`

## Features

- Enable the translator only on the current tab after clicking the extension icon.
- Translate selected words, phrases, or sentences.
- Show the translation near the mouse release position after selecting text.
- Keep webpage text unchanged.
- Default interface language is English.
- Default target language follows the selected interface language.
- Interface languages: English, Chinese, Japanese, and Korean.
- Target languages: English, Chinese, Japanese, Korean, French, Spanish, Russian, German, Portuguese, Italian, and Arabic.
- No-API providers: Microsoft Web, Kingsoft Iciba, Google Web, MyMemory, and Youdao Dictionary.
- API providers: Microsoft Translator, Youdao Translate, DeepL, OpenAI, DeepSeek, Kimi / Moonshot, Doubao / Volcano Ark, Qwen / DashScope, Zhipu GLM, and SiliconFlow.
- When translating to Chinese, a single English word can automatically use Youdao Dictionary for multiple meanings.
- Translation result panel supports copy and close actions.
- The result panel keeps provider and target-language labels separate from copied translation text.
- In version `0.1.9`, the result header is not selectable, while the translated text remains copyable.
- Optional allowlist mode can limit activation to selected domains.

## Current Selection Behavior

The stable selection logic is intentionally simple:

1. The user clicks the extension icon.
2. The user clicks `Enable` in the floating control panel.
3. The user selects text on the page.
4. On mouse release, the extension reads the current selection after a short delay.
5. The translation bubble appears near the mouse release position, choosing a nearby side that fits in the viewport.

This avoids full-page translation and avoids replacing webpage content.

## Security And Privacy

- The extension does not automatically inject into every page.
- The content script runs only after the user clicks the extension icon for the current tab.
- Only text actively selected by the user is sent to the chosen translation provider.
- The extension does not collect browsing history, screenshots, cookies, credentials, full webpage content, or translation history.
- API keys are stored locally with `chrome.storage.local` and are not sent to the publisher.
- No remote JavaScript is loaded or executed.
- No `eval` or dynamic remote code execution is used.
- Host permissions are limited to supported translation and AI service endpoints.

This public repository does not include private phone numbers, home addresses, store account details, payment details, API keys, GitHub tokens, browser profiles, or local user data.

## Permissions

- `activeTab`: access only the current tab after the user clicks the extension icon.
- `scripting`: inject the floating translator into the current tab after activation.
- `storage`: save local settings and user-provided API keys.

Host permissions are limited to supported translation and AI service endpoints.

## Install For Local Testing

1. Open `edge://extensions` or `chrome://extensions`.
2. Enable developer mode.
3. Choose `Load unpacked`.
4. Select this folder: `prepared/github-public`.
5. Open a normal webpage.
6. Click the SentinelLingo extension icon.
7. Click `Enable` in the floating panel.
8. Select text on the page.

If you update local files, reload the extension and refresh the test webpage.

## Translation Providers

No-API web providers are convenient, but they are not official paid APIs and may change when the provider changes its web endpoint.

Kingsoft Iciba is useful for sentence translation in mainland China without requiring a personal API key.

Youdao Dictionary is best for words and short phrases. For long sentences or paragraphs, use Microsoft Web, Kingsoft Iciba, Google Web, MyMemory, or an official API provider.

DeepL is included through its official API endpoints. DeepL no-API web scraping is not included.

AI providers use official or OpenAI-compatible APIs. The extension does not read AI website cookies or reverse-engineer logged-in web sessions.

## Versioning

The extension version is defined in `manifest.json`.

For each store update:

1. Increase the `version` value in `manifest.json`.
2. Rebuild the zip package.
3. Upload the new package to the store dashboard.

Chrome Web Store and Microsoft Edge Add-ons handle automatic updates after the new version is approved.
