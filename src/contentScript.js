(function initSentinelLingo() {
  if (window.__sentinelLingo?.showPanel) {
    window.__sentinelLingo.showPanel();
    return;
  }

  const DEFAULT_STATE = {
    enabled: false,
    provider: "microsoft-web",
    targetLanguage: "en",
    interfaceLanguage: "en",
    lastText: "",
    requestId: 0
  };

  const PROVIDER_OPTIONS = [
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

  const LANGUAGE_OPTIONS = ["en", "zh-CN", "ja", "ko", "fr", "es", "ru", "de", "pt", "it", "ar"];

  const I18N = {
    en: {
      title: "SentinelLingo",
      toggleOn: "Enabled",
      toggleOff: "Enable",
      hide: "Hide",
      options: "Settings",
      sourceTitle: "Translation source",
      targetTitle: "Target language",
      hint: "Only text you select is sent to the selected provider.",
      translating: "Translating...",
      failed: "Translation failed",
      copy: "Copy translation",
      close: "Close",
      translation: "Translation"
    },
    "zh-CN": {
      title: "SentinelLingo",
      toggleOn: "已开启",
      toggleOff: "开启",
      hide: "隐藏",
      options: "设置",
      sourceTitle: "翻译来源",
      targetTitle: "目标语言",
      hint: "只会把你主动选中的文字发送到当前来源。",
      translating: "正在翻译...",
      failed: "翻译失败",
      copy: "复制译文",
      close: "关闭",
      translation: "翻译"
    },
    ja: {
      title: "SentinelLingo",
      toggleOn: "有効",
      toggleOff: "有効化",
      hide: "隠す",
      options: "設定",
      sourceTitle: "翻訳元サービス",
      targetTitle: "翻訳先言語",
      hint: "選択したテキストだけを現在のサービスへ送信します。",
      translating: "翻訳中...",
      failed: "翻訳に失敗しました",
      copy: "翻訳をコピー",
      close: "閉じる",
      translation: "翻訳"
    },
    ko: {
      title: "SentinelLingo",
      toggleOn: "켜짐",
      toggleOff: "켜기",
      hide: "숨기기",
      options: "설정",
      sourceTitle: "번역 소스",
      targetTitle: "대상 언어",
      hint: "선택한 텍스트만 현재 번역 소스로 전송됩니다.",
      translating: "번역 중...",
      failed: "번역 실패",
      copy: "번역 복사",
      close: "닫기",
      translation: "번역"
    }
  };

  const PROVIDER_LABELS = {
    "microsoft-web": { en: "Microsoft Web (no API)", "zh-CN": "微软网页（免 API）", ja: "Microsoft Web（API 不要）", ko: "Microsoft 웹(API 없음)" },
    "iciba-web": { en: "Kingsoft Iciba (no API)", "zh-CN": "金山词霸（免 API）", ja: "金山詞霸（API 不要）", ko: "킹소프트 사전(API 없음)" },
    "google-web": { en: "Google Web (no API)", "zh-CN": "谷歌网页（免 API）", ja: "Google Web（API 不要）", ko: "Google 웹(API 없음)" },
    "mymemory-web": { en: "MyMemory (no API)", "zh-CN": "MyMemory（免 API）", ja: "MyMemory（API 不要）", ko: "MyMemory(API 없음)" },
    "youdao-web": { en: "Youdao Dictionary (no API)", "zh-CN": "有道词典（免 API）", ja: "有道辞書（API 不要）", ko: "유다오 사전(API 없음)" },
    "deepl-api": { en: "DeepL API", "zh-CN": "DeepL API", ja: "DeepL API", ko: "DeepL API" },
    "microsoft-api": { en: "Microsoft API", "zh-CN": "微软 API", ja: "Microsoft API", ko: "Microsoft API" },
    "youdao-api": { en: "Youdao API", "zh-CN": "有道 API", ja: "有道 API", ko: "유다오 API" },
    "openai-api": { en: "OpenAI API", "zh-CN": "OpenAI API", ja: "OpenAI API", ko: "OpenAI API" },
    "deepseek-api": { en: "DeepSeek API", "zh-CN": "DeepSeek API", ja: "DeepSeek API", ko: "DeepSeek API" },
    "kimi-api": { en: "Kimi API", "zh-CN": "Kimi API", ja: "Kimi API", ko: "Kimi API" },
    "doubao-api": { en: "Doubao API", "zh-CN": "豆包 API", ja: "Doubao API", ko: "Doubao API" },
    "qwen-api": { en: "Qwen API", "zh-CN": "通义千问 API", ja: "Qwen API", ko: "Qwen API" },
    "zhipu-api": { en: "Zhipu GLM API", "zh-CN": "智谱 GLM API", ja: "Zhipu GLM API", ko: "Zhipu GLM API" },
    "siliconflow-api": { en: "SiliconFlow API", "zh-CN": "SiliconFlow API", ja: "SiliconFlow API", ko: "SiliconFlow API" }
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

  const state = { ...DEFAULT_STATE };
  const host = document.createElement("div");
  host.id = "sentinel-lingo-root";
  const shadow = host.attachShadow({ mode: "closed" });

  const style = document.createElement("style");
  style.textContent = `
    :host {
      all: initial;
      color-scheme: light;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .panel {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 2147483647;
      width: 286px;
      box-sizing: border-box;
      padding: 12px;
      border: 1px solid rgba(19, 30, 47, 0.14);
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 16px 46px rgba(15, 23, 42, 0.18);
      color: #172033;
      backdrop-filter: blur(12px);
    }
    .panel[hidden], .bubble[hidden] { display: none; }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 10px;
    }
    .title { font-size: 14px; font-weight: 700; line-height: 1.2; }
    .close, .icon-button {
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: #526071;
      cursor: pointer;
      line-height: 1;
    }
    .close { width: 28px; height: 28px; font-size: 18px; }
    .icon-button { width: 26px; height: 26px; font-size: 14px; }
    .close:hover, .icon-button:hover { background: #eef2f6; color: #172033; }
    .controls {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    select, .button {
      width: 100%;
      height: 34px;
      box-sizing: border-box;
      border: 1px solid #cfd7e3;
      border-radius: 6px;
      background: #fff;
      color: #1a2638;
      font: inherit;
      font-size: 13px;
    }
    select { padding: 0 8px; cursor: pointer; }
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 10px;
      cursor: pointer;
      font-weight: 700;
    }
    .button.primary {
      grid-column: 1 / -1;
      border-color: #176b4d;
      background: #176b4d;
      color: #fff;
    }
    .button.primary.is-off { border-color: #31577d; background: #31577d; }
    .button.secondary { background: #f7f9fc; }
    .hint {
      margin-top: 9px;
      color: #667386;
      font-size: 12px;
      line-height: 1.45;
    }
    .bubble {
      position: fixed;
      z-index: 2147483647;
      width: min(340px, calc(100vw - 24px));
      max-height: min(280px, calc(100vh - 24px));
      box-sizing: border-box;
      padding: 10px 11px;
      border: 1px solid rgba(19, 30, 47, 0.15);
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.98);
      box-shadow: 0 14px 40px rgba(15, 23, 42, 0.20);
      color: #152033;
      backdrop-filter: blur(12px);
    }
    .bubble-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
      color: #5c6878;
      font-size: 12px;
    }
    .bubble-actions { display: inline-flex; gap: 4px; flex: 0 0 auto; }
    .translation {
      max-height: 220px;
      overflow: auto;
      color: #142032;
      font-size: 14px;
      line-height: 1.55;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .status { color: #6b7686; font-size: 13px; line-height: 1.5; }
  `;

  const panel = document.createElement("section");
  panel.className = "panel";
  const bubble = document.createElement("aside");
  bubble.className = "bubble";
  bubble.hidden = true;

  shadow.append(style, panel, bubble);
  document.documentElement.append(host);

  hydrate();

  document.addEventListener("mouseup", () => {
    if (state.enabled) window.setTimeout(handleSelection, 80);
  });

  document.addEventListener("mousedown", (event) => {
    if (!bubble.hidden && !host.contains(event.target)) bubble.hidden = true;
  });

  document.addEventListener("keyup", (event) => {
    if (state.enabled && (event.key === "Shift" || event.key === "Control" || event.key === "Meta")) handleSelection();
  });

  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type === "SHOW_TRANSLATOR_PANEL") showPanel();
  });

  window.__sentinelLingo = { showPanel };

  async function hydrate() {
    const saved = await chrome.storage.local.get({
      provider: DEFAULT_STATE.provider,
      targetLanguage: DEFAULT_STATE.targetLanguage,
      interfaceLanguage: DEFAULT_STATE.interfaceLanguage,
      syncTargetWithInterface: true
    });
    state.interfaceLanguage = saved.interfaceLanguage || DEFAULT_STATE.interfaceLanguage;
    state.targetLanguage = saved.syncTargetWithInterface
      ? interfaceToTarget(state.interfaceLanguage)
      : saved.targetLanguage || DEFAULT_STATE.targetLanguage;
    state.provider = saved.provider || DEFAULT_STATE.provider;
    renderPanel();
    renderBubble();
    showPanel();
  }

  function renderPanel() {
    const t = getText();
    panel.innerHTML = `
      <div class="top">
        <div class="title">${escapeHtml(t.title)}</div>
        <button class="close" type="button" title="${escapeHtml(t.hide)}">×</button>
      </div>
      <div class="controls">
        <button class="button primary ${state.enabled ? "" : "is-off"}" type="button" data-action="toggle"></button>
        <select data-role="provider" title="${escapeHtml(t.sourceTitle)}">${renderProviderOptions()}</select>
        <select data-role="target" title="${escapeHtml(t.targetTitle)}">${renderLanguageOptions()}</select>
        <button class="button secondary" type="button" data-action="options">${escapeHtml(t.options)}</button>
      </div>
      <div class="hint">${escapeHtml(t.hint)}</div>
    `;

    const toggleButton = panel.querySelector('[data-action="toggle"]');
    toggleButton.textContent = state.enabled ? t.toggleOn : t.toggleOff;
    panel.querySelector(".close").addEventListener("click", () => {
      panel.hidden = true;
    });
    toggleButton.addEventListener("click", () => {
      state.enabled = !state.enabled;
      renderPanel();
    });
    panel.querySelector('[data-role="provider"]').addEventListener("change", (event) => {
      state.provider = event.target.value;
      chrome.storage.local.set({ provider: state.provider });
    });
    panel.querySelector('[data-role="target"]').addEventListener("change", (event) => {
      state.targetLanguage = event.target.value;
      chrome.storage.local.set({ targetLanguage: state.targetLanguage, syncTargetWithInterface: false });
      renderPanel();
    });
    panel.querySelector('[data-action="options"]').addEventListener("click", () => {
      chrome.runtime.sendMessage({ type: "OPEN_TRANSLATOR_OPTIONS" });
    });
  }

  function renderBubble() {
    const t = getText();
    bubble.innerHTML = `
      <div class="bubble-head">
        <span data-role="bubble-title">${escapeHtml(t.translation)}</span>
        <span class="bubble-actions">
          <button class="icon-button" type="button" data-action="copy" title="${escapeHtml(t.copy)}">Copy</button>
          <button class="icon-button" type="button" data-action="close-bubble" title="${escapeHtml(t.close)}">×</button>
        </span>
      </div>
      <div class="translation" data-role="translation"></div>
    `;
    bubble.querySelector('[data-action="close-bubble"]').addEventListener("click", () => {
      bubble.hidden = true;
    });
    bubble.querySelector('[data-action="copy"]').addEventListener("click", async () => {
      const text = bubble.querySelector('[data-role="translation"]').textContent.trim();
      if (text) await navigator.clipboard.writeText(text);
    });
  }

  function showPanel() {
    panel.hidden = false;
  }

  async function handleSelection() {
    const selection = window.getSelection();
    const text = selection?.toString().replace(/\s+/g, " ").trim() || "";
    if (!text || text === state.lastText) return;
    const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
    const rect = range?.getBoundingClientRect();
    if (!rect) return;

    const t = getText();
    const requestId = ++state.requestId;
    const translationNode = bubble.querySelector('[data-role="translation"]');
    const bubbleTitle = bubble.querySelector('[data-role="bubble-title"]');
    state.lastText = text;
    bubble.hidden = false;
    positionBubble(rect);
    bubbleTitle.textContent = `${getProviderLabel(state.provider)} → ${getLanguageLabel(state.targetLanguage)}`;
    translationNode.className = "status";
    translationNode.textContent = t.translating;

    const response = await chrome.runtime.sendMessage({
      type: "TRANSLATE_SELECTION",
      payload: { text, provider: state.provider, targetLanguage: state.targetLanguage }
    });

    if (requestId !== state.requestId) return;
    translationNode.className = "translation";
    if (response?.ok) {
      translationNode.textContent = response.result.translatedText;
      bubbleTitle.textContent = `${getProviderLabel(response.result.provider)} → ${getLanguageLabel(state.targetLanguage)}`;
    } else {
      translationNode.textContent = response?.error || t.failed;
    }
  }

  function positionBubble(rect) {
    const margin = 12;
    const primaryGap = 18;
    const sideGap = 14;
    const bubbleWidth = Math.min(340, window.innerWidth - margin * 2);
    const bubbleHeight = Math.min(Math.max(bubble.offsetHeight || 160, 120), window.innerHeight - margin * 2);
    const positions = [
      { left: rect.left + rect.width / 2 - bubbleWidth / 2, top: rect.bottom + primaryGap },
      { left: rect.right + sideGap, top: rect.top + rect.height / 2 - bubbleHeight / 2 },
      { left: rect.left - bubbleWidth - sideGap, top: rect.top + rect.height / 2 - bubbleHeight / 2 },
      { left: rect.left + rect.width / 2 - bubbleWidth / 2, top: rect.top - bubbleHeight - primaryGap }
    ];
    const chosen = positions.find((position) =>
      position.left >= margin
      && position.top >= margin
      && position.left + bubbleWidth <= window.innerWidth - margin
      && position.top + bubbleHeight <= window.innerHeight - margin
    ) || { left: window.innerWidth - bubbleWidth - margin, top: window.innerHeight - bubbleHeight - margin };
    bubble.style.left = `${clamp(chosen.left, margin, window.innerWidth - bubbleWidth - margin)}px`;
    bubble.style.top = `${clamp(chosen.top, margin, window.innerHeight - bubbleHeight - margin)}px`;
  }

  function renderProviderOptions() {
    return PROVIDER_OPTIONS.map((provider) =>
      `<option value="${provider}" ${provider === state.provider ? "selected" : ""}>${escapeHtml(getProviderLabel(provider))}</option>`
    ).join("");
  }

  function renderLanguageOptions() {
    return LANGUAGE_OPTIONS.map((language) =>
      `<option value="${language}" ${language === state.targetLanguage ? "selected" : ""}>${escapeHtml(getLanguageLabel(language))}</option>`
    ).join("");
  }

  function getText() {
    return I18N[state.interfaceLanguage] || I18N.en;
  }

  function getProviderLabel(provider) {
    return PROVIDER_LABELS[provider]?.[state.interfaceLanguage] || PROVIDER_LABELS[provider]?.en || provider;
  }

  function getLanguageLabel(language) {
    return LANGUAGE_LABELS[language]?.[state.interfaceLanguage] || LANGUAGE_LABELS[language]?.en || language;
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

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }
})();


