# SentinelLingo

SentinelLingo is a privacy-minded selected-text translation extension for Chrome and Microsoft Edge. It uses Manifest V3, works from a small floating panel, and translates only text the user actively selects.

## Features

- Click the extension icon to enable the translator only on the current tab.
- Translate selected words, phrases, or sentences in a small floating result panel.
- Keep webpage text unchanged. The extension does not replace page content.
- Default interface language is English.
- Default target language follows the selected interface language.
- Interface languages: English, Chinese, Japanese, and Korean.
- Target languages: English, Chinese, Japanese, Korean, French, Spanish, Russian, German, Portuguese, Italian, and Arabic.
- No-API providers: Microsoft Web, Kingsoft Iciba, Google Web, MyMemory, and Youdao Dictionary.
- API providers: Microsoft Translator, Youdao Translate, DeepL, OpenAI, DeepSeek, Kimi / Moonshot, Doubao / Volcano Ark, Qwen / DashScope, Zhipu GLM, and SiliconFlow.
- When translating to Chinese, a single English word can automatically use Youdao Dictionary for multiple meanings.
- Translation result panel supports copy and close actions.
- Optional allowlist mode can limit activation to selected domains.

## Security And Privacy

- The extension does not automatically inject into every page.
- The content script runs only after the user clicks the extension icon for the current tab.
- Only text actively selected by the user is sent to the chosen translation provider.
- The extension does not collect browsing history, screenshots, cookies, credentials, full webpage content, or translation history.
- API keys are stored locally with `chrome.storage.local` and are not sent to the publisher.
- No remote JavaScript is loaded or executed.
- No `eval` or dynamic remote code execution is used.
- Host permissions are limited to supported translation and AI service endpoints.

## Permissions

- `activeTab`: access only the current tab after the user clicks the extension icon.
- `scripting`: inject the floating translator into the current tab after activation.
- `storage`: save local settings and user-provided API keys.

Host permissions are limited to:

- `translate.googleapis.com`
- `edge.microsoft.com`
- `www.bing.com`
- `api.cognitive.microsofttranslator.com`
- `dict.youdao.com`
- `dictionary.iciba.com`
- `api.mymemory.translated.net`
- `openapi.youdao.com`
- `api-free.deepl.com`
- `api.deepl.com`
- `api.openai.com`
- `api.deepseek.com`
- `api.moonshot.ai`
- `ark.cn-beijing.volces.com`
- `dashscope.aliyuncs.com`
- `open.bigmodel.cn`
- `api.siliconflow.cn`

## Install For Local Testing

1. Open the Chrome or Edge extensions page.
2. Enable developer mode.
3. Choose "Load unpacked".
4. Select this project folder.
5. Open a normal webpage.
6. Click the SentinelLingo extension icon.
7. Click Enable in the floating panel and select text on the page.

## Translation Providers

No-API web providers are convenient, but they are not official paid APIs and may change when the provider changes its web endpoint.

Kingsoft Iciba is useful for sentence translation in mainland China without requiring a personal API key.

Youdao Dictionary is best for words and short phrases. For long sentences or paragraphs, use Microsoft Web, Kingsoft Iciba, Google Web, MyMemory, or an official API provider.

DeepL is included through its official API endpoints. DeepL no-API web scraping is not included.

AI providers use official or OpenAI-compatible APIs. The extension does not read AI website cookies or reverse-engineer logged-in web sessions.

## Public Privacy Policy

Use `docs/privacy-policy.md` or `store/privacy-policy.md` as the public privacy policy text for store submission.

## Versioning

The current extension version is defined in `manifest.json`.

For each store update:

1. Increase the `version` value in `manifest.json`.
2. Rebuild the zip package.
3. Upload the new package to the store dashboard.

Chrome Web Store and Microsoft Edge Add-ons handle automatic updates after the new version is approved.
