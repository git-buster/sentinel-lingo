# Permission Justification

Current stable version: `0.1.9`

## `activeTab`

Used to access only the current tab after the user clicks the extension icon. This allows the extension to show the floating translator on the current page without requesting automatic access to all websites.

## `scripting`

Used to inject the content script into the current tab after user activation.

## `storage`

Used to save user settings locally, including selected provider, target language, interface language, allowlist settings, and user-provided API keys.

## Host Permissions

Host permissions are limited to supported translation and AI provider endpoints:

- `translate.googleapis.com`: Google web translation source.
- `edge.microsoft.com`: Microsoft web translation token endpoint.
- `api.cognitive.microsofttranslator.com`: Microsoft Translator web/API endpoint.
- `dict.youdao.com`: Youdao dictionary no-API source.
- `dictionary.iciba.com`: Kingsoft Iciba no-API source.
- `api.mymemory.translated.net`: MyMemory no-API source.
- `openapi.youdao.com`: Youdao official API.
- `api-free.deepl.com` and `api.deepl.com`: DeepL API.
- `api.openai.com`: OpenAI API.
- `api.deepseek.com`: DeepSeek API.
- `api.moonshot.ai`: Kimi / Moonshot API.
- `ark.cn-beijing.volces.com`: Doubao / Volcano Ark API.
- `dashscope.aliyuncs.com`: Qwen / DashScope API.
- `open.bigmodel.cn`: Zhipu GLM API.
- `api.siliconflow.cn`: SiliconFlow API.
