const DEFAULT_OPTIONS = {
  interfaceLanguage: "en",
  syncTargetWithInterface: true,
  provider: "microsoft-web",
  targetLanguage: "en",
  autoYoudaoForSingleWord: true,
  allowlistEnabled: false,
  allowedHosts: "",
  microsoftKey: "",
  microsoftRegion: "",
  youdaoAppKey: "",
  youdaoAppSecret: "",
  deeplKey: "",
  deeplUseFree: true,
  openaiKey: "",
  openaiModel: "gpt-4o-mini",
  deepseekKey: "",
  deepseekModel: "deepseek-chat",
  kimiKey: "",
  kimiModel: "moonshot-v1-8k",
  doubaoKey: "",
  doubaoModel: "",
  qwenKey: "",
  qwenModel: "qwen-turbo",
  zhipuKey: "",
  zhipuModel: "glm-4-flash",
  siliconflowKey: "",
  siliconflowModel: "Qwen/Qwen2.5-7B-Instruct"
};

const UI_LANGUAGES = ["en", "zh-CN", "ja", "ko"];
const TARGET_LANGUAGES = ["en", "zh-CN", "ja", "ko", "fr", "es", "ru", "de", "pt", "it", "ar"];
const PROVIDERS = [
  "microsoft-web",
  "iciba-web",
  "google-web",
  "mymemory-web",
  "youdao-web",
  "deepl-api",
  "microsoft-api",
  "youdao-api",
  "openai-api",
  "deepseek-api",
  "kimi-api",
  "doubao-api",
  "qwen-api",
  "zhipu-api",
  "siliconflow-api"
];

const I18N = {
  en: {
    title: "SentinelLingo",
    intro: "The extension only injects into the current tab after you click the extension icon, and only sends text you actively select.",
    interfaceLanguage: "Interface language",
    provider: "Default translation source",
    targetLanguage: "Default target language",
    syncTarget: "Keep target language the same as interface language",
    autoYoudao: "Use Youdao Dictionary automatically for a single English word",
    allowlist: "Only enable on allowed websites",
    allowedHosts: "Allowed website domains",
    save: "Save settings",
    saved: "Saved",
    securityTitle: "Security Notes",
    securityOne: "No remote scripts, no eval, no browsing-history collection, and no translation history. API keys are stored locally with chrome.storage.local.",
    securityTwo: "No-API sources use public/web endpoints and may change. API sources are more stable but require your own keys.",
    apiKeys: "Translation API Keys",
    aiApis: "AI API Providers",
    microsoft: "Microsoft Translator",
    youdao: "Youdao Translate",
    deepl: "DeepL",
    useDeepLFree: "Use DeepL API Free endpoint",
    model: "Model",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "General",
    privacy: "Privacy"
  },
  "zh-CN": {
    title: "SentinelLingo",
    intro: "\u63D2\u4EF6\u53EA\u5728\u4F60\u70B9\u51FB\u6269\u5C55\u56FE\u6807\u540E\u6CE8\u5165\u5F53\u524D\u6807\u7B7E\u9875\uFF0C\u53EA\u53D1\u9001\u4F60\u4E3B\u52A8\u9009\u4E2D\u7684\u6587\u5B57\u3002",
    interfaceLanguage: "\u754C\u9762\u8BED\u8A00",
    provider: "\u9ED8\u8BA4\u7FFB\u8BD1\u6765\u6E90",
    targetLanguage: "\u9ED8\u8BA4\u76EE\u6807\u8BED\u8A00",
    syncTarget: "\u76EE\u6807\u8BED\u8A00\u8DDF\u968F\u754C\u9762\u8BED\u8A00",
    autoYoudao: "\u5355\u4E2A\u82F1\u6587\u5355\u8BCD\u81EA\u52A8\u4F7F\u7528\u6709\u9053\u8BCD\u5178",
    allowlist: "\u53EA\u5141\u8BB8\u767D\u540D\u5355\u7F51\u7AD9\u542F\u7528",
    allowedHosts: "\u767D\u540D\u5355\u57DF\u540D",
    save: "\u4FDD\u5B58\u8BBE\u7F6E",
    saved: "\u5DF2\u4FDD\u5B58",
    securityTitle: "\u5B89\u5168\u8BF4\u660E",
    securityOne: "\u6CA1\u6709\u8FDC\u7A0B\u811A\u672C\uFF0C\u6CA1\u6709 eval\uFF0C\u4E0D\u6536\u96C6\u6D4F\u89C8\u8BB0\u5F55\uFF0C\u4E5F\u4E0D\u4FDD\u5B58\u7FFB\u8BD1\u5386\u53F2\u3002API \u5BC6\u94A5\u53EA\u4FDD\u5B58\u5728\u672C\u673A chrome.storage.local\u3002",
    securityTwo: "\u514D API \u6765\u6E90\u4F7F\u7528\u516C\u5F00/\u7F51\u9875\u7AEF\u70B9\uFF0C\u53EF\u80FD\u968F\u670D\u52A1\u8C03\u6574\u800C\u53D8\u5316\u3002API \u6765\u6E90\u66F4\u7A33\u5B9A\uFF0C\u4F46\u9700\u8981\u4F60\u81EA\u5DF1\u7684\u5BC6\u94A5\u3002",
    apiKeys: "\u7FFB\u8BD1 API \u5BC6\u94A5",
    aiApis: "AI API \u63D0\u4F9B\u5546",
    microsoft: "\u5FAE\u8F6F\u7FFB\u8BD1",
    youdao: "\u6709\u9053\u7FFB\u8BD1",
    deepl: "DeepL",
    useDeepLFree: "\u4F7F\u7528 DeepL API Free \u7AEF\u70B9",
    model: "\u6A21\u578B",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "\u5E38\u89C4",
    privacy: "\u9690\u79C1"
  },
  ja: {
    title: "SentinelLingo",
    intro: "\u62E1\u5F35\u6A5F\u80FD\u30A2\u30A4\u30B3\u30F3\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u305F\u73FE\u5728\u306E\u30BF\u30D6\u306B\u3060\u3051\u6CE8\u5165\u3057\u3001\u9078\u629E\u3057\u305F\u30C6\u30AD\u30B9\u30C8\u3060\u3051\u3092\u9001\u4FE1\u3057\u307E\u3059\u3002",
    interfaceLanguage: "\u8868\u793A\u8A00\u8A9E",
    provider: "\u65E2\u5B9A\u306E\u7FFB\u8A33\u5143\u30B5\u30FC\u30D3\u30B9",
    targetLanguage: "\u65E2\u5B9A\u306E\u7FFB\u8A33\u5148\u8A00\u8A9E",
    syncTarget: "\u7FFB\u8A33\u5148\u8A00\u8A9E\u3092\u8868\u793A\u8A00\u8A9E\u306B\u5408\u308F\u305B\u308B",
    autoYoudao: "\u82F1\u5358\u8A9E\u306E\u307F\u306E\u5834\u5408\u306F\u6709\u9053\u8F9E\u66F8\u3092\u4F7F\u3046",
    allowlist: "\u8A31\u53EF\u3057\u305F\u30B5\u30A4\u30C8\u306E\u307F\u6709\u52B9\u5316",
    allowedHosts: "\u8A31\u53EF\u30C9\u30E1\u30A4\u30F3",
    save: "\u4FDD\u5B58",
    saved: "\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    securityTitle: "\u30BB\u30AD\u30E5\u30EA\u30C6\u30A3",
    securityOne: "\u30EA\u30E2\u30FC\u30C8\u30B9\u30AF\u30EA\u30D7\u30C8\u3001eval\u3001\u95B2\u89A7\u5C65\u6B74\u53CE\u96C6\u3001\u7FFB\u8A33\u5C65\u6B74\u4FDD\u5B58\u306F\u3042\u308A\u307E\u305B\u3093\u3002API \u30AD\u30FC\u306F\u30ED\u30FC\u30AB\u30EB\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002",
    securityTwo: "API \u4E0D\u8981\u306E\u30BD\u30FC\u30B9\u306F\u516C\u958B/\u30A6\u30A7\u30D6\u7AEF\u70B9\u3092\u4F7F\u3046\u305F\u3081\u5909\u66F4\u3055\u308C\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",
    apiKeys: "\u7FFB\u8A33 API \u30AD\u30FC",
    aiApis: "AI API",
    microsoft: "Microsoft Translator",
    youdao: "\u6709\u9053\u7FFB\u8A33",
    deepl: "DeepL",
    useDeepLFree: "DeepL API Free \u7AEF\u70B9\u3092\u4F7F\u3046",
    model: "\u30E2\u30C7\u30EB",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "\u4E00\u822C",
    privacy: "\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC"
  },
  ko: {
    title: "SentinelLingo",
    intro: "\uD655\uC7A5 \uC544\uC774\uCF58\uC744 \uD074\uB9AD\uD55C \uD604\uC7AC \uD0ED\uC5D0\uB9CC \uC8FC\uC785\uB418\uBA70, \uC120\uD0DD\uD55C \uD14D\uC2A4\uD2B8\uB9CC \uC804\uC1A1\uD569\uB2C8\uB2E4.",
    interfaceLanguage: "\uC778\uD130\uD398\uC774\uC2A4 \uC5B8\uC5B4",
    provider: "\uAE30\uBCF8 \uBC88\uC5ED \uC18C\uC2A4",
    targetLanguage: "\uAE30\uBCF8 \uB300\uC0C1 \uC5B8\uC5B4",
    syncTarget: "\uB300\uC0C1 \uC5B8\uC5B4\uB97C \uC778\uD130\uD398\uC774\uC2A4 \uC5B8\uC5B4\uC640 \uB9DE\uCD94\uAE30",
    autoYoudao: "\uC601\uC5B4 \uB2E8\uC5B4 \uD558\uB098\uB294 \uC720\uB2E4\uC624 \uC0AC\uC804 \uC0AC\uC6A9",
    allowlist: "\uD5C8\uC6A9\uB41C \uC0AC\uC774\uD2B8\uC5D0\uC11C\uB9CC \uC0AC\uC6A9",
    allowedHosts: "\uD5C8\uC6A9 \uB3C4\uBA54\uC778",
    save: "\uC800\uC7A5",
    saved: "\uC800\uC7A5\uB428",
    securityTitle: "\uBCF4\uC548 \uC548\uB0B4",
    securityOne: "\uC6D0\uACA9 \uC2A4\uD06C\uB9BD\uD2B8, eval, \uBC29\uBB38 \uAE30\uB85D \uC218\uC9D1, \uBC88\uC5ED \uAE30\uB85D \uC800\uC7A5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. API \uD0A4\uB294 \uB85C\uCEEC\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4.",
    securityTwo: "API \uC5C6\uB294 \uC18C\uC2A4\uB294 \uACF5\uAC1C/\uC6F9 \uC5D4\uB4DC\uD3EC\uC778\uD2B8\uB97C \uC0AC\uC6A9\uD558\uBBC0\uB85C \uBCC0\uACBD\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    apiKeys: "\uBC88\uC5ED API \uD0A4",
    aiApis: "AI API",
    microsoft: "Microsoft Translator",
    youdao: "Youdao Translate",
    deepl: "DeepL",
    useDeepLFree: "DeepL API Free \uC5D4\uB4DC\uD3EC\uC778\uD2B8 \uC0AC\uC6A9",
    model: "\uBAA8\uB378",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "\uC77C\uBC18",
    privacy: "\uAC1C\uC778\uC815\uBCF4"
  }
};

const UI_LANGUAGE_LABELS = {
  en: "English",
  "zh-CN": "\u4E2D\u6587",
  ja: "\u65E5\u672C\u8A9E",
  ko: "\uD55C\uAD6D\uC5B4"
};

const LANGUAGE_LABELS = {
  en: { en: "English", "zh-CN": "\u82F1\u8BED", ja: "\u82F1\u8A9E", ko: "\uC601\uC5B4" },
  "zh-CN": { en: "Chinese", "zh-CN": "\u4E2D\u6587", ja: "\u4E2D\u56FD\u8A9E", ko: "\uC911\uAD6D\uC5B4" },
  ja: { en: "Japanese", "zh-CN": "\u65E5\u8BED", ja: "\u65E5\u672C\u8A9E", ko: "\uC77C\uBCF8\uC5B4" },
  ko: { en: "Korean", "zh-CN": "\u97E9\u8BED", ja: "\u97D3\u56FD\u8A9E", ko: "\uD55C\uAD6D\uC5B4" },
  fr: { en: "French", "zh-CN": "\u6CD5\u8BED", ja: "\u30D5\u30E9\u30F3\u30B9\u8A9E", ko: "\uD504\uB791\uC2A4\uC5B4" },
  es: { en: "Spanish", "zh-CN": "\u897F\u73ED\u7259\u8BED", ja: "\u30B9\u30DA\u30A4\u30F3\u8A9E", ko: "\uC2A4\uD398\uC778\uC5B4" },
  ru: { en: "Russian", "zh-CN": "\u4FC4\u8BED", ja: "\u30ED\u30B7\u30A2\u8A9E", ko: "\uB7EC\uC2DC\uC544\uC5B4" },
  de: { en: "German", "zh-CN": "\u5FB7\u8BED", ja: "\u30C9\u30A4\u30C4\u8A9E", ko: "\uB3C5\uC77C\uC5B4" },
  pt: { en: "Portuguese", "zh-CN": "\u8461\u8404\u7259\u8BED", ja: "\u30DD\u30EB\u30C8\u30AC\u30EB\u8A9E", ko: "\uD3EC\uB974\uD22C\uAC08\uC5B4" },
  it: { en: "Italian", "zh-CN": "\u610F\u5927\u5229\u8BED", ja: "\u30A4\u30BF\u30EA\u30A2\u8A9E", ko: "\uC774\uD0C8\uB9AC\uC544\uC5B4" },
  ar: { en: "Arabic", "zh-CN": "\u963F\u62C9\u4F2F\u8BED", ja: "\u30A2\u30E9\u30D3\u30A2\u8A9E", ko: "\uC544\uB78D\uC5B4" }
};

const PROVIDER_LABELS = {
  "microsoft-web": { en: "Microsoft Web (no API)", "zh-CN": "\u5FAE\u8F6F\u7F51\u9875\uFF08\u514D API\uFF09" },
  "iciba-web": { en: "Kingsoft Iciba (no API)", "zh-CN": "\u91D1\u5C71\u8BCD\u9738\uFF08\u514D API\uFF09" },
  "google-web": { en: "Google Web (no API)", "zh-CN": "\u8C37\u6B4C\u7F51\u9875\uFF08\u514D API\uFF09" },
  "mymemory-web": { en: "MyMemory (no API)", "zh-CN": "MyMemory\uFF08\u514D API\uFF09" },
  "youdao-web": { en: "Youdao Dictionary (no API)", "zh-CN": "\u6709\u9053\u8BCD\u5178\uFF08\u514D API\uFF09" },
  "deepl-api": { en: "DeepL API", "zh-CN": "DeepL API" },
  "microsoft-api": { en: "Microsoft API", "zh-CN": "\u5FAE\u8F6F API" },
  "youdao-api": { en: "Youdao API", "zh-CN": "\u6709\u9053 API" },
  "openai-api": { en: "OpenAI API", "zh-CN": "OpenAI API" },
  "deepseek-api": { en: "DeepSeek API", "zh-CN": "DeepSeek API" },
  "kimi-api": { en: "Kimi API", "zh-CN": "Kimi API" },
  "doubao-api": { en: "Doubao API", "zh-CN": "\u8C46\u5305 API" },
  "qwen-api": { en: "Qwen API", "zh-CN": "\u901A\u4E49\u5343\u95EE API" },
  "zhipu-api": { en: "Zhipu GLM API", "zh-CN": "\u667A\u8C31 GLM API" },
  "siliconflow-api": { en: "SiliconFlow API", "zh-CN": "SiliconFlow API" }
};

const AI_FIELDS = [
  ["openai", "OpenAI"],
  ["deepseek", "DeepSeek"],
  ["kimi", "Kimi / Moonshot"],
  ["doubao", "Doubao / Volcano Ark"],
  ["qwen", "Qwen / DashScope"],
  ["zhipu", "Zhipu GLM"],
  ["siliconflow", "SiliconFlow"]
];

const form = document.querySelector(".settings");
let currentOptions = { ...DEFAULT_OPTIONS };

hydrate();

async function hydrate() {
  currentOptions = normalizeOptions(await chrome.storage.local.get(DEFAULT_OPTIONS));
  render();
}

function render() {
  const t = getText();
  document.documentElement.lang = currentOptions.interfaceLanguage;
  document.title = t.title;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t[node.dataset.i18n] || node.textContent;
  });

  form.innerHTML = `
    <fieldset>
      <legend>${escapeHtml(t.general)}</legend>
      ${selectField("interfaceLanguage", t.interfaceLanguage, UI_LANGUAGES, UI_LANGUAGE_LABELS)}
      ${checkboxField("syncTargetWithInterface", t.syncTarget)}
      ${selectField("provider", t.provider, PROVIDERS, PROVIDER_LABELS)}
      ${selectField("targetLanguage", t.targetLanguage, TARGET_LANGUAGES, LANGUAGE_LABELS, currentOptions.syncTargetWithInterface)}
      ${checkboxField("autoYoudaoForSingleWord", t.autoYoudao)}
    </fieldset>

    <fieldset>
      <legend>${escapeHtml(t.privacy)}</legend>
      ${checkboxField("allowlistEnabled", t.allowlist)}
      ${textareaField("allowedHosts", t.allowedHosts, "example.com\\n*.example.org")}
    </fieldset>

    <fieldset>
      <legend>${escapeHtml(t.apiKeys)}</legend>
      ${passwordField("microsoftKey", `${t.microsoft} ${t.key}`)}
      ${textField("microsoftRegion", `${t.microsoft} ${t.region}`, "eastasia")}
      ${passwordField("youdaoAppKey", `${t.youdao} ${t.appKey}`)}
      ${passwordField("youdaoAppSecret", `${t.youdao} ${t.appSecret}`)}
      ${passwordField("deeplKey", `${t.deepl} ${t.key}`)}
      ${checkboxField("deeplUseFree", t.useDeepLFree)}
    </fieldset>

    <fieldset>
      <legend>${escapeHtml(t.aiApis)}</legend>
      ${AI_FIELDS.map(([prefix, label]) => `
        <div class="api-pair">
          ${passwordField(`${prefix}Key`, `${label} ${t.key}`)}
          ${textField(`${prefix}Model`, `${label} ${t.model}`)}
        </div>
      `).join("")}
    </fieldset>

    <div class="actions">
      <button type="submit">${escapeHtml(t.save)}</button>
      <span class="status" role="status"></span>
    </div>
  `;

  form.addEventListener("submit", saveOptions, { once: true });
  form.elements.interfaceLanguage.addEventListener("change", async (event) => {
    currentOptions.interfaceLanguage = event.target.value;
    if (form.elements.syncTargetWithInterface.checked) {
      currentOptions.targetLanguage = interfaceToTarget(event.target.value);
    }
    await saveOptionsFromForm(false);
    render();
  });
  form.elements.syncTargetWithInterface.addEventListener("change", async (event) => {
    currentOptions.syncTargetWithInterface = event.target.checked;
    if (event.target.checked) {
      currentOptions.targetLanguage = interfaceToTarget(form.elements.interfaceLanguage.value);
    }
    await saveOptionsFromForm(false);
    render();
  });
}

async function saveOptions(event) {
  event.preventDefault();
  await saveOptionsFromForm(true);
}

async function saveOptionsFromForm(showStatus) {
  const formData = new FormData(form);
  const options = Object.fromEntries(formData.entries());
  for (const key of ["syncTargetWithInterface", "autoYoudaoForSingleWord", "allowlistEnabled", "deeplUseFree"]) {
    options[key] = form.elements[key]?.checked || false;
  }
  if (options.syncTargetWithInterface) {
    options.targetLanguage = interfaceToTarget(options.interfaceLanguage);
  }
  currentOptions = normalizeOptions(options);
  await chrome.storage.local.set(currentOptions);
  if (showStatus) {
    const statusNode = form.querySelector(".status");
    statusNode.textContent = getText().saved;
    window.setTimeout(() => {
      statusNode.textContent = "";
    }, 1600);
  }
}

function normalizeOptions(options) {
  const normalized = { ...DEFAULT_OPTIONS, ...options };
  if (normalized.syncTargetWithInterface) {
    normalized.targetLanguage = interfaceToTarget(normalized.interfaceLanguage);
  }
  return normalized;
}

function getText() {
  return I18N[currentOptions.interfaceLanguage] || I18N.en;
}

function selectField(name, label, values, labels, disabled = false) {
  return `
    <label>
      ${escapeHtml(label)}
      <select name="${name}" ${disabled ? "disabled" : ""}>
        ${values.map((value) => `<option value="${value}" ${currentOptions[name] === value ? "selected" : ""}>${escapeHtml(getLabel(labels, value))}</option>`).join("")}
      </select>
    </label>
  `;
}

function checkboxField(name, label) {
  return `
    <label class="checkbox">
      <input name="${name}" type="checkbox" ${currentOptions[name] ? "checked" : ""}>
      ${escapeHtml(label)}
    </label>
  `;
}

function textField(name, label, placeholder = "") {
  return `
    <label>
      ${escapeHtml(label)}
      <input name="${name}" type="text" value="${escapeHtml(currentOptions[name] || "")}" autocomplete="off" placeholder="${escapeHtml(placeholder)}">
    </label>
  `;
}

function passwordField(name, label) {
  return `
    <label>
      ${escapeHtml(label)}
      <input name="${name}" type="password" value="${escapeHtml(currentOptions[name] || "")}" autocomplete="off">
    </label>
  `;
}

function textareaField(name, label, placeholder = "") {
  return `
    <label>
      ${escapeHtml(label)}
      <textarea name="${name}" rows="4" placeholder="${escapeHtml(placeholder)}">${escapeHtml(currentOptions[name] || "")}</textarea>
    </label>
  `;
}

function getLabel(labels, value) {
  if (typeof labels[value] === "string") return labels[value];
  return labels[value]?.[currentOptions.interfaceLanguage] || labels[value]?.en || value;
}

function interfaceToTarget(language) {
  return ({ en: "en", "zh-CN": "zh-CN", ja: "ja", ko: "ko" })[language] || "en";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

