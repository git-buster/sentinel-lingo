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
    intro: "插件只在你点击扩展图标后注入当前标签页，只发送你主动选中的文字。",
    interfaceLanguage: "界面语言",
    provider: "默认翻译来源",
    targetLanguage: "默认目标语言",
    syncTarget: "目标语言跟随界面语言",
    autoYoudao: "单个英文单词自动使用有道词典",
    allowlist: "只允许白名单网站启用",
    allowedHosts: "白名单域名",
    save: "保存设置",
    saved: "已保存",
    securityTitle: "安全说明",
    securityOne: "没有远程脚本，没有 eval，不收集浏览记录，也不保存翻译历史。API 密钥只保存在本机 chrome.storage.local。",
    securityTwo: "免 API 来源使用公开/网页端点，可能随服务调整而变化。API 来源更稳定，但需要你自己的密钥。",
    apiKeys: "翻译 API 密钥",
    aiApis: "AI API 提供商",
    microsoft: "微软翻译",
    youdao: "有道翻译",
    deepl: "DeepL",
    useDeepLFree: "使用 DeepL API Free 端点",
    model: "模型",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "常规",
    privacy: "隐私"
  },
  ja: {
    title: "SentinelLingo",
    intro: "拡張機能アイコンをクリックした現在のタブにだけ注入し、選択したテキストだけを送信します。",
    interfaceLanguage: "表示言語",
    provider: "既定の翻訳元サービス",
    targetLanguage: "既定の翻訳先言語",
    syncTarget: "翻訳先言語を表示言語に合わせる",
    autoYoudao: "英単語のみの場合は有道辞書を使う",
    allowlist: "許可したサイトのみ有効化",
    allowedHosts: "許可ドメイン",
    save: "保存",
    saved: "保存しました",
    securityTitle: "セキュリティ",
    securityOne: "リモートスクリプト、eval、閲覧履歴収集、翻訳履歴保存はありません。API キーはローカルに保存されます。",
    securityTwo: "API 不要のソースは公開/ウェブ端点を使うため変更される可能性があります。",
    apiKeys: "翻訳 API キー",
    aiApis: "AI API",
    microsoft: "Microsoft Translator",
    youdao: "有道翻訳",
    deepl: "DeepL",
    useDeepLFree: "DeepL API Free 端点を使う",
    model: "モデル",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "一般",
    privacy: "プライバシー"
  },
  ko: {
    title: "SentinelLingo",
    intro: "확장 아이콘을 클릭한 현재 탭에만 주입되며, 선택한 텍스트만 전송합니다.",
    interfaceLanguage: "인터페이스 언어",
    provider: "기본 번역 소스",
    targetLanguage: "기본 대상 언어",
    syncTarget: "대상 언어를 인터페이스 언어와 맞추기",
    autoYoudao: "영어 단어 하나는 유다오 사전 사용",
    allowlist: "허용된 사이트에서만 사용",
    allowedHosts: "허용 도메인",
    save: "저장",
    saved: "저장됨",
    securityTitle: "보안 안내",
    securityOne: "원격 스크립트, eval, 방문 기록 수집, 번역 기록 저장이 없습니다. API 키는 로컬에 저장됩니다.",
    securityTwo: "API 없는 소스는 공개/웹 엔드포인트를 사용하므로 변경될 수 있습니다.",
    apiKeys: "번역 API 키",
    aiApis: "AI API",
    microsoft: "Microsoft Translator",
    youdao: "Youdao Translate",
    deepl: "DeepL",
    useDeepLFree: "DeepL API Free 엔드포인트 사용",
    model: "모델",
    key: "API Key",
    region: "Region",
    appKey: "App Key",
    appSecret: "App Secret",
    general: "일반",
    privacy: "개인정보"
  }
};

const UI_LANGUAGE_LABELS = {
  en: "English",
  "zh-CN": "中文",
  ja: "日本語",
  ko: "한국어"
};

const LANGUAGE_LABELS = {
  en: { en: "English", "zh-CN": "英语", ja: "英語", ko: "영어" },
  "zh-CN": { en: "Chinese", "zh-CN": "中文", ja: "中国語", ko: "중국어" },
  ja: { en: "Japanese", "zh-CN": "日语", ja: "日本語", ko: "일본어" },
  ko: { en: "Korean", "zh-CN": "韩语", ja: "韓国語", ko: "한국어" },
  fr: { en: "French", "zh-CN": "法语", ja: "フランス語", ko: "프랑스어" },
  es: { en: "Spanish", "zh-CN": "西班牙语", ja: "スペイン語", ko: "스페인어" },
  ru: { en: "Russian", "zh-CN": "俄语", ja: "ロシア語", ko: "러시아어" },
  de: { en: "German", "zh-CN": "德语", ja: "ドイツ語", ko: "독일어" },
  pt: { en: "Portuguese", "zh-CN": "葡萄牙语", ja: "ポルトガル語", ko: "포르투갈어" },
  it: { en: "Italian", "zh-CN": "意大利语", ja: "イタリア語", ko: "이탈리아어" },
  ar: { en: "Arabic", "zh-CN": "阿拉伯语", ja: "アラビア語", ko: "아랍어" }
};

const PROVIDER_LABELS = {
  "microsoft-web": { en: "Microsoft Web (no API)", "zh-CN": "微软网页（免 API）" },
  "iciba-web": { en: "Kingsoft Iciba (no API)", "zh-CN": "金山词霸（免 API）" },
  "google-web": { en: "Google Web (no API)", "zh-CN": "谷歌网页（免 API）" },
  "mymemory-web": { en: "MyMemory (no API)", "zh-CN": "MyMemory（免 API）" },
  "youdao-web": { en: "Youdao Dictionary (no API)", "zh-CN": "有道词典（免 API）" },
  "deepl-api": { en: "DeepL API", "zh-CN": "DeepL API" },
  "microsoft-api": { en: "Microsoft API", "zh-CN": "微软 API" },
  "youdao-api": { en: "Youdao API", "zh-CN": "有道 API" },
  "openai-api": { en: "OpenAI API", "zh-CN": "OpenAI API" },
  "deepseek-api": { en: "DeepSeek API", "zh-CN": "DeepSeek API" },
  "kimi-api": { en: "Kimi API", "zh-CN": "Kimi API" },
  "doubao-api": { en: "Doubao API", "zh-CN": "豆包 API" },
  "qwen-api": { en: "Qwen API", "zh-CN": "通义千问 API" },
  "zhipu-api": { en: "Zhipu GLM API", "zh-CN": "智谱 GLM API" },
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

