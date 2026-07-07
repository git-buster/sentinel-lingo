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
    lastSelectionKey: "",
    lastSelectionAt: 0,
    lastAnchor: null,
    lastPointer: null,
    isSelecting: false,
    selectionTimer: 0,
    selectionWatcher: 0,
    lastObservedSelection: "",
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
      toggleOn: "\u5DF2\u5F00\u542F",
      toggleOff: "\u5F00\u542F",
      hide: "\u9690\u85CF",
      options: "\u8BBE\u7F6E",
      sourceTitle: "\u7FFB\u8BD1\u6765\u6E90",
      targetTitle: "\u76EE\u6807\u8BED\u8A00",
      hint: "\u53EA\u4F1A\u628A\u4F60\u4E3B\u52A8\u9009\u4E2D\u7684\u6587\u5B57\u53D1\u9001\u5230\u5F53\u524D\u6765\u6E90\u3002",
      translating: "\u6B63\u5728\u7FFB\u8BD1...",
      failed: "\u7FFB\u8BD1\u5931\u8D25",
      copy: "\u590D\u5236\u8BD1\u6587",
      close: "\u5173\u95ED",
      translation: "\u7FFB\u8BD1"
    },
    ja: {
      title: "SentinelLingo",
      toggleOn: "\u6709\u52B9",
      toggleOff: "\u6709\u52B9\u5316",
      hide: "\u96A0\u3059",
      options: "\u8A2D\u5B9A",
      sourceTitle: "\u7FFB\u8A33\u5143\u30B5\u30FC\u30D3\u30B9",
      targetTitle: "\u7FFB\u8A33\u5148\u8A00\u8A9E",
      hint: "\u9078\u629E\u3057\u305F\u30C6\u30AD\u30B9\u30C8\u3060\u3051\u3092\u73FE\u5728\u306E\u30B5\u30FC\u30D3\u30B9\u3078\u9001\u4FE1\u3057\u307E\u3059\u3002",
      translating: "\u7FFB\u8A33\u4E2D...",
      failed: "\u7FFB\u8A33\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
      copy: "\u7FFB\u8A33\u3092\u30B3\u30D4\u30FC",
      close: "\u9589\u3058\u308B",
      translation: "\u7FFB\u8A33"
    },
    ko: {
      title: "SentinelLingo",
      toggleOn: "\uCF1C\uC9D0",
      toggleOff: "\uCF1C\uAE30",
      hide: "\uC228\uAE30\uAE30",
      options: "\uC124\uC815",
      sourceTitle: "\uBC88\uC5ED \uC18C\uC2A4",
      targetTitle: "\uB300\uC0C1 \uC5B8\uC5B4",
      hint: "\uC120\uD0DD\uD55C \uD14D\uC2A4\uD2B8\uB9CC \uD604\uC7AC \uBC88\uC5ED \uC18C\uC2A4\uB85C \uC804\uC1A1\uB429\uB2C8\uB2E4.",
      translating: "\uBC88\uC5ED \uC911...",
      failed: "\uBC88\uC5ED \uC2E4\uD328",
      copy: "\uBC88\uC5ED \uBCF5\uC0AC",
      close: "\uB2EB\uAE30",
      translation: "\uBC88\uC5ED"
    }
  };

  const PROVIDER_LABELS = {
    "microsoft-web": { en: "Microsoft Web (no API)", "zh-CN": "\u5FAE\u8F6F\u7F51\u9875\uFF08\u514D API\uFF09", ja: "Microsoft Web\uFF08API \u4E0D\u8981\uFF09", ko: "Microsoft \uC6F9(API \uC5C6\uC74C)" },
    "iciba-web": { en: "Kingsoft Iciba (no API)", "zh-CN": "\u91D1\u5C71\u8BCD\u9738\uFF08\u514D API\uFF09", ja: "\u91D1\u5C71\u8A5E\u9738\uFF08API \u4E0D\u8981\uFF09", ko: "\uD0B9\uC18C\uD504\uD2B8 \uC0AC\uC804(API \uC5C6\uC74C)" },
    "google-web": { en: "Google Web (no API)", "zh-CN": "\u8C37\u6B4C\u7F51\u9875\uFF08\u514D API\uFF09", ja: "Google Web\uFF08API \u4E0D\u8981\uFF09", ko: "Google \uC6F9(API \uC5C6\uC74C)" },
    "mymemory-web": { en: "MyMemory (no API)", "zh-CN": "MyMemory\uFF08\u514D API\uFF09", ja: "MyMemory\uFF08API \u4E0D\u8981\uFF09", ko: "MyMemory(API \uC5C6\uC74C)" },
    "youdao-web": { en: "Youdao Dictionary (no API)", "zh-CN": "\u6709\u9053\u8BCD\u5178\uFF08\u514D API\uFF09", ja: "\u6709\u9053\u8F9E\u66F8\uFF08API \u4E0D\u8981\uFF09", ko: "\uC720\uB2E4\uC624 \uC0AC\uC804(API \uC5C6\uC74C)" },
    "deepl-api": { en: "DeepL API", "zh-CN": "DeepL API", ja: "DeepL API", ko: "DeepL API" },
    "microsoft-api": { en: "Microsoft API", "zh-CN": "\u5FAE\u8F6F API", ja: "Microsoft API", ko: "Microsoft API" },
    "youdao-api": { en: "Youdao API", "zh-CN": "\u6709\u9053 API", ja: "\u6709\u9053 API", ko: "\uC720\uB2E4\uC624 API" },
    "openai-api": { en: "OpenAI API", "zh-CN": "OpenAI API", ja: "OpenAI API", ko: "OpenAI API" },
    "deepseek-api": { en: "DeepSeek API", "zh-CN": "DeepSeek API", ja: "DeepSeek API", ko: "DeepSeek API" },
    "kimi-api": { en: "Kimi API", "zh-CN": "Kimi API", ja: "Kimi API", ko: "Kimi API" },
    "doubao-api": { en: "Doubao API", "zh-CN": "\u8C46\u5305 API", ja: "Doubao API", ko: "Doubao API" },
    "qwen-api": { en: "Qwen API", "zh-CN": "\u901A\u4E49\u5343\u95EE API", ja: "Qwen API", ko: "Qwen API" },
    "zhipu-api": { en: "Zhipu GLM API", "zh-CN": "\u667A\u8C31 GLM API", ja: "Zhipu GLM API", ko: "Zhipu GLM API" },
    "siliconflow-api": { en: "SiliconFlow API", "zh-CN": "SiliconFlow API", ja: "SiliconFlow API", ko: "SiliconFlow API" }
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

  document.addEventListener("pointerdown", (event) => {
    state.isSelecting = true;
    rememberPointer(event);
  }, true);

  document.addEventListener("pointerup", (event) => {
    state.isSelecting = false;
    rememberPointer(event);
    scheduleSelectionCheck(80);
  }, true);

  document.addEventListener("mouseup", (event) => {
    state.isSelecting = false;
    rememberPointer(event);
    scheduleSelectionCheck(120);
  }, true);

  document.addEventListener("selectionchange", () => {
    if (!state.isSelecting) scheduleSelectionCheck(220);
  });

  document.addEventListener("mousedown", (event) => {
    if (!bubble.hidden && !host.contains(event.target)) bubble.hidden = true;
  }, true);

  document.addEventListener("keyup", (event) => {
    if (event.key === "Shift" || event.key === "Control" || event.key === "Meta" || event.key.startsWith("Arrow")) {
      scheduleSelectionCheck(80);
    }
  }, true);

  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type === "SHOW_TRANSLATOR_PANEL") showPanel();
  });

  window.__sentinelLingo = { showPanel, scheduleSelectionCheck };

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
        <button class="close" type="button" title="${escapeHtml(t.hide)}">\u00D7</button>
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
      if (state.enabled) startSelectionWatcher();
      else stopSelectionWatcher();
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
          <button class="icon-button" type="button" data-action="close-bubble" title="${escapeHtml(t.close)}">\u00D7</button>
        </span>
      </div>
      <div class="translation" data-role="translation"></div>
    `;
    bubble.querySelector('[data-action="close-bubble"]').addEventListener("click", () => {
      bubble.hidden = true;
      state.lastObservedSelection = getCurrentSelectionText();
    });
    bubble.querySelector('[data-action="copy"]').addEventListener("click", async () => {
      const text = bubble.querySelector('[data-role="translation"]').textContent.trim();
      if (text) await navigator.clipboard.writeText(text);
    });
  }

  function showPanel() {
    panel.hidden = false;
  }

  function rememberPointer(event) {
    if (!event || typeof event.clientX !== "number" || typeof event.clientY !== "number") return;
    if (event.clientX < 0 || event.clientY < 0 || event.clientX > window.innerWidth || event.clientY > window.innerHeight) {
      return;
    }
    state.lastPointer = { x: event.clientX, y: event.clientY };
  }

  function scheduleSelectionCheck(delay) {
    if (!state.enabled) return;
    window.clearTimeout(state.selectionTimer);
    state.selectionTimer = window.setTimeout(() => {
      handleSelection(state.lastPointer);
    }, delay);
  }

  function startSelectionWatcher() {
    stopSelectionWatcher();
    state.lastObservedSelection = "";
    scheduleSelectionCheck(40);
    state.selectionWatcher = window.setInterval(() => {
      if (!state.enabled) {
        stopSelectionWatcher();
        return;
      }

      const text = getCurrentSelectionText();
      if (!text) {
        state.lastObservedSelection = "";
        return;
      }

      if (text !== state.lastObservedSelection) {
        state.lastObservedSelection = text;
        scheduleSelectionCheck(40);
      }
    }, 260);
  }

  function stopSelectionWatcher() {
    if (state.selectionWatcher) {
      window.clearInterval(state.selectionWatcher);
      state.selectionWatcher = 0;
    }
    window.clearTimeout(state.selectionTimer);
  }

  async function handleSelection(pointer) {
    const selection = window.getSelection();
    const text = normalizeSelectionText(selection?.toString());
    if (!text) return;
    const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
    const anchor = getSelectionAnchor(range, pointer);
    if (!anchor) return;

    const selectionKey = `${text}|${Math.round(anchor.x)}|${Math.round(anchor.y)}`;
    const now = Date.now();
    if (!bubble.hidden && selectionKey === state.lastSelectionKey && now - state.lastSelectionAt < 800) return;

    const t = getText();
    const requestId = ++state.requestId;
    const translationNode = bubble.querySelector('[data-role="translation"]');
    const bubbleTitle = bubble.querySelector('[data-role="bubble-title"]');
    state.lastText = text;
    state.lastSelectionKey = selectionKey;
    state.lastSelectionAt = now;
    state.lastAnchor = anchor;
    state.lastObservedSelection = text;
    bubble.hidden = false;
    positionBubble(anchor);
    bubbleTitle.textContent = `${getProviderLabel(state.provider)} \u2192 ${getLanguageLabel(state.targetLanguage)}`;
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
      bubbleTitle.textContent = `${getProviderLabel(response.result.provider)} \u2192 ${getLanguageLabel(state.targetLanguage)}`;
    } else {
      translationNode.textContent = response?.error || t.failed;
    }
    positionBubble(state.lastAnchor || anchor);
  }

  function getSelectionAnchor(range, pointer) {
    if (!range) return null;
    const rects = Array.from(range.getClientRects()).filter(isUsableRect);
    const fallbackRect = isUsableRect(range.getBoundingClientRect()) ? range.getBoundingClientRect() : null;
    if (!rects.length && !fallbackRect) return null;

    const point = getPointerPoint(pointer);
    const anchorRect = point && rects.length
      ? findNearestRect(rects, point)
      : rects[rects.length - 1] || fallbackRect;
    const x = point
      ? clamp(point.x, anchorRect.left, anchorRect.right)
      : anchorRect.left + anchorRect.width / 2;
    const y = point
      ? clamp(point.y, anchorRect.top, anchorRect.bottom)
      : anchorRect.bottom;

    return { rect: anchorRect, x, y };
  }

  function getPointerPoint(point) {
    if (!point || typeof point.x !== "number" || typeof point.y !== "number") return null;
    if (point.x < 0 || point.y < 0 || point.x > window.innerWidth || point.y > window.innerHeight) {
      return null;
    }
    return point;
  }

  function findNearestRect(rects, point) {
    return rects.reduce((best, rect) => {
      const bestDistance = distanceToRect(point, best);
      const distance = distanceToRect(point, rect);
      return distance < bestDistance ? rect : best;
    }, rects[0]);
  }

  function distanceToRect(point, rect) {
    const x = clamp(point.x, rect.left, rect.right);
    const y = clamp(point.y, rect.top, rect.bottom);
    return Math.hypot(point.x - x, point.y - y);
  }

  function isUsableRect(rect) {
    return Boolean(rect)
      && rect.width > 0
      && rect.height > 0
      && rect.bottom >= 0
      && rect.right >= 0
      && rect.top <= window.innerHeight
      && rect.left <= window.innerWidth;
  }

  function positionBubble(anchor) {
    if (!anchor) return;
    const margin = 12;
    const primaryGap = 8;
    const sideGap = 14;
    const bubbleWidth = Math.min(340, window.innerWidth - margin * 2);
    const bubbleHeight = Math.min(Math.max(bubble.offsetHeight || 160, 120), window.innerHeight - margin * 2);
    const rect = anchor.rect;
    const centeredLeft = anchor.x - bubbleWidth / 2;
    const positions = [
      { left: centeredLeft, top: rect.bottom + primaryGap },
      { left: centeredLeft, top: rect.top - bubbleHeight - primaryGap },
      { left: rect.right + sideGap, top: rect.top + rect.height / 2 - bubbleHeight / 2 },
      { left: rect.left - bubbleWidth - sideGap, top: rect.top + rect.height / 2 - bubbleHeight / 2 }
    ];
    const chosen = positions.find((position) =>
      position.left >= margin
      && position.top >= margin
      && position.left + bubbleWidth <= window.innerWidth - margin
      && position.top + bubbleHeight <= window.innerHeight - margin
    ) || positions[0];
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

  function getCurrentSelectionText() {
    return normalizeSelectionText(window.getSelection()?.toString());
  }

  function normalizeSelectionText(text) {
    return String(text || "").replace(/\s+/g, " ").trim();
  }
})();


