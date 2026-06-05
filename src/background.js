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

const LANGUAGE_MAP = {
  "zh-CN": { google: "zh-CN", microsoft: "zh-Hans", youdao: "zh-CHS", youdaoWeb: "ZH_CN", iciba: "zh", deepl: "ZH", mymemory: "zh-CN" },
  en: { google: "en", microsoft: "en", youdao: "en", youdaoWeb: "EN", iciba: "en", deepl: "EN-US", mymemory: "en" },
  ja: { google: "ja", microsoft: "ja", youdao: "ja", youdaoWeb: "JA", iciba: "ja", deepl: "JA", mymemory: "ja" },
  ko: { google: "ko", microsoft: "ko", youdao: "ko", youdaoWeb: "KR", iciba: "ko", deepl: "KO", mymemory: "ko" },
  fr: { google: "fr", microsoft: "fr", youdao: "fr", youdaoWeb: "FR", iciba: "fr", deepl: "FR", mymemory: "fr" },
  es: { google: "es", microsoft: "es", youdao: "es", youdaoWeb: "SP", iciba: "es", deepl: "ES", mymemory: "es" },
  ru: { google: "ru", microsoft: "ru", youdao: "ru", youdaoWeb: "RU", iciba: "ru", deepl: "RU", mymemory: "ru" },
  de: { google: "de", microsoft: "de", youdao: "de", youdaoWeb: "DE", iciba: "de", deepl: "DE", mymemory: "de" },
  pt: { google: "pt", microsoft: "pt", youdao: "pt", youdaoWeb: "PT", iciba: "pt", deepl: "PT-PT", mymemory: "pt" },
  it: { google: "it", microsoft: "it", youdao: "it", youdaoWeb: "IT", iciba: "it", deepl: "IT", mymemory: "it" },
  ar: { google: "ar", microsoft: "ar", youdao: "ar", youdaoWeb: "AR", iciba: "ar", deepl: "AR", mymemory: "ar" }
};

const UI_TO_TARGET_LANGUAGE = {
  en: "en",
  "zh-CN": "zh-CN",
  ja: "ja",
  ko: "ko"
};

const ICIBA_SIGNATURE_SALT = "7ece94d9f9c202b0d2ec557dg4r9bc";

const AI_PROVIDERS = {
  "openai-api": {
    keyField: "openaiKey",
    modelField: "openaiModel",
    endpoint: "https://api.openai.com/v1/chat/completions",
    name: "OpenAI"
  },
  "deepseek-api": {
    keyField: "deepseekKey",
    modelField: "deepseekModel",
    endpoint: "https://api.deepseek.com/chat/completions",
    name: "DeepSeek"
  },
  "kimi-api": {
    keyField: "kimiKey",
    modelField: "kimiModel",
    endpoint: "https://api.moonshot.ai/v1/chat/completions",
    name: "Kimi"
  },
  "doubao-api": {
    keyField: "doubaoKey",
    modelField: "doubaoModel",
    endpoint: "https://ark.cn-beijing.volces.com/api/v3/chat/completions",
    name: "Doubao / Volcano Ark"
  },
  "qwen-api": {
    keyField: "qwenKey",
    modelField: "qwenModel",
    endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
    name: "Qwen"
  },
  "zhipu-api": {
    keyField: "zhipuKey",
    modelField: "zhipuModel",
    endpoint: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
    name: "Zhipu GLM"
  },
  "siliconflow-api": {
    keyField: "siliconflowKey",
    modelField: "siliconflowModel",
    endpoint: "https://api.siliconflow.cn/v1/chat/completions",
    name: "SiliconFlow"
  }
};

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id || !tab.url || !/^https?:\/\//i.test(tab.url)) {
    return;
  }

  try {
    const options = await getOptions();
    if (!isUrlAllowed(tab.url, options)) {
      await chrome.runtime.openOptionsPage();
      return;
    }

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["src/contentScript.js"]
    });

    await chrome.tabs.sendMessage(tab.id, { type: "SHOW_TRANSLATOR_PANEL" });
  } catch (error) {
    console.warn("Unable to inject translator:", error);
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "TRANSLATE_SELECTION") {
    translateSelection(message.payload)
      .then((result) => sendResponse({ ok: true, result }))
      .catch((error) => sendResponse({ ok: false, error: formatError(error) }));
    return true;
  }

  if (message?.type === "OPEN_TRANSLATOR_OPTIONS") {
    chrome.runtime.openOptionsPage();
    sendResponse({ ok: true });
    return false;
  }

  return false;
});

async function translateSelection(payload) {
  const text = normalizeText(payload?.text);
  if (!text) {
    throw new Error("No text selected.");
  }

  if (text.length > 4000) {
    throw new Error("Selected text is too long. Please keep it under 4000 characters.");
  }

  const options = await getOptions();
  const targetLanguage = payload?.targetLanguage || getEffectiveTargetLanguage(options);
  const requestedProvider = normalizeProvider(payload?.provider || options.provider || DEFAULT_OPTIONS.provider);
  const provider = shouldUseYoudaoDictionary(text, targetLanguage, options)
    ? "youdao-web"
    : requestedProvider;

  if (provider === "google-web") return translateWithGoogle(text, targetLanguage);
  if (provider === "microsoft-web") return translateWithMicrosoftWeb(text, targetLanguage);
  if (provider === "microsoft-api") return translateWithMicrosoft(text, targetLanguage, options);
  if (provider === "youdao-web") return translateWithYoudaoWeb(text, targetLanguage);
  if (provider === "iciba-web") return translateWithIciba(text, targetLanguage);
  if (provider === "mymemory-web") return translateWithMyMemory(text, targetLanguage);
  if (provider === "youdao-api") return translateWithYoudao(text, targetLanguage, options);
  if (provider === "deepl-api") return translateWithDeepL(text, targetLanguage, options);
  if (AI_PROVIDERS[provider]) return translateWithAi(provider, text, targetLanguage, options);

  throw new Error("Unknown translation provider.");
}

async function getOptions() {
  const options = await chrome.storage.local.get(DEFAULT_OPTIONS);
  return normalizeOptions(options);
}

function normalizeOptions(options) {
  const normalized = { ...DEFAULT_OPTIONS, ...options };
  if (normalized.syncTargetWithInterface) {
    normalized.targetLanguage = UI_TO_TARGET_LANGUAGE[normalized.interfaceLanguage] || normalized.targetLanguage;
  }
  return normalized;
}

function getEffectiveTargetLanguage(options) {
  return options.syncTargetWithInterface
    ? UI_TO_TARGET_LANGUAGE[options.interfaceLanguage] || options.targetLanguage || DEFAULT_OPTIONS.targetLanguage
    : options.targetLanguage || DEFAULT_OPTIONS.targetLanguage;
}

async function translateWithGoogle(text, targetLanguage) {
  const target = mapLanguage(targetLanguage, "google");
  const params = new URLSearchParams({ client: "gtx", sl: "auto", tl: target, dt: "t", q: text });
  const response = await fetch(`https://translate.googleapis.com/translate_a/single?${params}`);
  if (!response.ok) throw new Error(`Google Translate failed: ${response.status}`);
  const data = await response.json();
  const translatedText = Array.isArray(data?.[0]) ? data[0].map((part) => part?.[0] || "").join("") : "";
  if (!translatedText) throw new Error("Google Translate returned no result.");
  return { provider: "google-web", translatedText, detectedLanguage: data?.[2] || "auto" };
}

async function translateWithMicrosoftWeb(text, targetLanguage) {
  const target = mapLanguage(targetLanguage, "microsoft");
  const tokenResponse = await fetch("https://edge.microsoft.com/translate/auth");
  if (!tokenResponse.ok) throw new Error(`Microsoft web token failed: ${tokenResponse.status}`);
  const token = (await tokenResponse.text()).trim();
  if (!token) throw new Error("Microsoft web token was empty.");

  const params = new URLSearchParams({ "api-version": "3.0", to: target });
  const response = await fetch(`https://api.cognitive.microsofttranslator.com/translate?${params}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify([{ text }])
  });
  if (!response.ok) throw new Error(`Microsoft web translation failed: ${response.status}`);
  const data = await response.json();
  const translatedText = data?.[0]?.translations?.[0]?.text || "";
  if (!translatedText) throw new Error("Microsoft web translation returned no result.");
  return { provider: "microsoft-web", translatedText, detectedLanguage: data?.[0]?.detectedLanguage?.language || "auto" };
}

async function translateWithMicrosoft(text, targetLanguage, options) {
  if (!options.microsoftKey) throw new Error("Please enter your Microsoft Translator key in options.");
  const target = mapLanguage(targetLanguage, "microsoft");
  const params = new URLSearchParams({ "api-version": "3.0", to: target });
  const headers = { "Content-Type": "application/json", "Ocp-Apim-Subscription-Key": options.microsoftKey };
  if (options.microsoftRegion) headers["Ocp-Apim-Subscription-Region"] = options.microsoftRegion;
  const response = await fetch(`https://api.cognitive.microsofttranslator.com/translate?${params}`, {
    method: "POST",
    headers,
    body: JSON.stringify([{ text }])
  });
  if (!response.ok) throw new Error(`Microsoft Translator failed: ${response.status}`);
  const data = await response.json();
  const translatedText = data?.[0]?.translations?.[0]?.text || "";
  if (!translatedText) throw new Error("Microsoft Translator returned no result.");
  return { provider: "microsoft-api", translatedText, detectedLanguage: data?.[0]?.detectedLanguage?.language || "auto" };
}

async function translateWithYoudaoWeb(text, targetLanguage) {
  const params = new URLSearchParams({ q: text });
  const response = await fetch(`https://dict.youdao.com/jsonapi?${params}`);
  if (!response.ok) throw new Error(`Youdao dictionary failed: ${response.status}`);
  const data = await response.json();
  const translatedText = extractYoudaoDictionaryText(data, targetLanguage);
  if (!translatedText) throw new Error("Youdao dictionary returned no result.");
  return { provider: "youdao-web", translatedText, detectedLanguage: data?.meta?.guessLanguage || "auto" };
}

async function translateWithIciba(text, targetLanguage) {
  const target = mapLanguage(targetLanguage, "iciba");
  const timestamp = Date.now().toString();
  const path = "/dictionary/fy/batch";
  const signature = md5(`${path}61000006${timestamp}${ICIBA_SIGNATURE_SALT}`);
  const params = new URLSearchParams({ client: "6", key: "1000006", timestamp, signature });
  const response = await fetch(`https://dictionary.iciba.com${path}?${params}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ from: "auto", to: target, textList: [text] })
  });
  if (!response.ok) throw new Error(`Kingsoft translation failed: ${response.status}`);
  const data = await response.json();
  if (data.code !== 1) throw new Error(data.msg || "Kingsoft returned no result.");
  const translatedText = Array.isArray(data.data) ? data.data.map((item) => item?.out || "").filter(Boolean).join("\n") : "";
  if (!translatedText) throw new Error("Kingsoft returned no result.");
  return { provider: "iciba-web", translatedText, detectedLanguage: data.data?.[0]?.from || "auto" };
}

async function translateWithMyMemory(text, targetLanguage) {
  const source = guessSourceLanguage(text, targetLanguage);
  const target = mapLanguage(targetLanguage, "mymemory");
  const params = new URLSearchParams({ q: text, langpair: `${source}|${target}` });
  const response = await fetch(`https://api.mymemory.translated.net/get?${params}`);
  if (!response.ok) throw new Error(`MyMemory failed: ${response.status}`);
  const data = await response.json();
  const translatedText = stripHtml(data?.responseData?.translatedText || "");
  if (!translatedText || data.responseStatus >= 400) {
    throw new Error(data.responseDetails || "MyMemory returned no result.");
  }
  return { provider: "mymemory-web", translatedText, detectedLanguage: source };
}

async function translateWithYoudao(text, targetLanguage, options) {
  if (!options.youdaoAppKey || !options.youdaoAppSecret) {
    throw new Error("Please enter your Youdao App Key and App Secret in options.");
  }
  const salt = crypto.randomUUID();
  const curtime = Math.floor(Date.now() / 1000).toString();
  const input = getYoudaoSignInput(text);
  const sign = await sha256(`${options.youdaoAppKey}${input}${salt}${curtime}${options.youdaoAppSecret}`);
  const params = new URLSearchParams({
    q: text,
    from: "auto",
    to: mapLanguage(targetLanguage, "youdao"),
    appKey: options.youdaoAppKey,
    salt,
    sign,
    signType: "v3",
    curtime
  });
  const response = await fetch("https://openapi.youdao.com/api", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params
  });
  if (!response.ok) throw new Error(`Youdao API failed: ${response.status}`);
  const data = await response.json();
  if (data.errorCode && data.errorCode !== "0") throw new Error(`Youdao API error: ${data.errorCode}`);
  const translatedText = Array.isArray(data.translation) ? data.translation.join("\n") : "";
  if (!translatedText) throw new Error("Youdao API returned no result.");
  return { provider: "youdao-api", translatedText, detectedLanguage: data.l || "auto" };
}

async function translateWithDeepL(text, targetLanguage, options) {
  if (!options.deeplKey) throw new Error("Please enter your DeepL API key in options.");
  const endpoint = options.deeplUseFree ? "https://api-free.deepl.com/v2/translate" : "https://api.deepl.com/v2/translate";
  const params = new URLSearchParams({ text, target_lang: mapLanguage(targetLanguage, "deepl") });
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${options.deeplKey}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params
  });
  if (!response.ok) throw new Error(`DeepL API failed: ${response.status}`);
  const data = await response.json();
  const translatedText = data?.translations?.[0]?.text || "";
  if (!translatedText) throw new Error("DeepL returned no result.");
  return { provider: "deepl-api", translatedText, detectedLanguage: data?.translations?.[0]?.detected_source_language || "auto" };
}

async function translateWithAi(provider, text, targetLanguage, options) {
  const config = AI_PROVIDERS[provider];
  const key = options[config.keyField];
  const model = options[config.modelField];
  if (!key) throw new Error(`Please enter your ${config.name} API key in options.`);
  if (!model) throw new Error(`Please enter your ${config.name} model in options.`);

  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      messages: [
        {
          role: "system",
          content: `Translate into ${targetLanguage}. Only output the translation. Preserve meaning, names, code, numbers, and formatting.`
        },
        { role: "user", content: text }
      ]
    })
  });
  if (!response.ok) throw new Error(`${config.name} API failed: ${response.status}`);
  const data = await response.json();
  const translatedText = data?.choices?.[0]?.message?.content?.trim() || "";
  if (!translatedText) throw new Error(`${config.name} returned no result.`);
  return { provider, translatedText, detectedLanguage: "auto" };
}

function normalizeProvider(provider) {
  const aliases = { google: "google-web", microsoft: "microsoft-api", youdao: "youdao-api" };
  return aliases[provider] || provider;
}

function shouldUseYoudaoDictionary(text, targetLanguage, options) {
  return Boolean(options.autoYoudaoForSingleWord) && targetLanguage === "zh-CN" && isSingleEnglishWord(text);
}

function isSingleEnglishWord(text) {
  return /^[A-Za-z]+(?:['-][A-Za-z]+)?$/.test(text) && text.length <= 48;
}

function extractYoudaoDictionaryText(data, targetLanguage) {
  const lines = [];
  const ecTranslations = data?.ec?.word?.trs;
  if (Array.isArray(ecTranslations)) {
    for (const item of ecTranslations) {
      const value = item?.tr?.[0]?.l?.i;
      if (Array.isArray(value)) lines.push(...value);
      else if (typeof value === "string") lines.push(value);
    }
  }
  const webTranslations = data?.web_trans?.["web-translation"];
  if (Array.isArray(webTranslations)) {
    const first = webTranslations[0]?.trans;
    if (Array.isArray(first)) lines.push(...first.map((item) => item?.value || "").filter(Boolean));
  }
  const compactLines = [...new Set(lines.map(stripHtml).filter(Boolean))];
  if (!compactLines.length) return "";
  return compactLines.slice(0, targetLanguage === "zh-CN" ? 5 : 6).join("\n");
}

function stripHtml(value) {
  return String(value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function guessSourceLanguage(text, targetLanguage) {
  if (targetLanguage !== "en" && /^[\x00-\x7F\s.,!?;:'"()[\]{}-]+$/.test(text)) return "en";
  if (targetLanguage !== "zh-CN" && /[\u3400-\u9FFF]/.test(text)) return "zh-CN";
  if (targetLanguage !== "ja" && /[\u3040-\u30FF]/.test(text)) return "ja";
  if (targetLanguage !== "ko" && /[\uAC00-\uD7AF]/.test(text)) return "ko";
  return targetLanguage === "en" ? "zh-CN" : "en";
}

function md5(input) {
  const bytes = utf8Bytes(input);
  const originalBitLength = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const bitLength = BigInt(originalBitLength);
  for (let index = 0; index < 8; index += 1) bytes.push(Number((bitLength >> BigInt(index * 8)) & 0xffn));

  let a = 0x67452301;
  let b = 0xefcdab89;
  let c = 0x98badcfe;
  let d = 0x10325476;
  const shifts = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
  ];
  const table = Array.from({ length: 64 }, (_, index) => Math.floor(Math.abs(Math.sin(index + 1)) * 0x100000000));

  for (let offset = 0; offset < bytes.length; offset += 64) {
    const words = [];
    for (let index = 0; index < 16; index += 1) {
      const base = offset + index * 4;
      words[index] = bytes[base] | (bytes[base + 1] << 8) | (bytes[base + 2] << 16) | (bytes[base + 3] << 24);
    }
    let aa = a;
    let bb = b;
    let cc = c;
    let dd = d;
    for (let index = 0; index < 64; index += 1) {
      let f;
      let g;
      if (index < 16) {
        f = (bb & cc) | (~bb & dd);
        g = index;
      } else if (index < 32) {
        f = (dd & bb) | (~dd & cc);
        g = (5 * index + 1) % 16;
      } else if (index < 48) {
        f = bb ^ cc ^ dd;
        g = (3 * index + 5) % 16;
      } else {
        f = cc ^ (bb | ~dd);
        g = (7 * index) % 16;
      }
      const next = dd;
      dd = cc;
      cc = bb;
      bb = add32(bb, rotateLeft(add32(add32(aa, f), add32(table[index], words[g])), shifts[index]));
      aa = next;
    }
    a = add32(a, aa);
    b = add32(b, bb);
    c = add32(c, cc);
    d = add32(d, dd);
  }
  return [a, b, c, d].map(toLittleEndianHex).join("");
}

function utf8Bytes(value) {
  return Array.from(new TextEncoder().encode(value));
}

function add32(a, b) {
  return (a + b) | 0;
}

function rotateLeft(value, count) {
  return (value << count) | (value >>> (32 - count));
}

function toLittleEndianHex(value) {
  let output = "";
  for (let index = 0; index < 4; index += 1) output += ((value >>> (index * 8)) & 0xff).toString(16).padStart(2, "0");
  return output;
}

function mapLanguage(targetLanguage, provider) {
  return LANGUAGE_MAP[targetLanguage]?.[provider] || LANGUAGE_MAP.en[provider] || "en";
}

function normalizeText(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function isUrlAllowed(url, options) {
  if (!options.allowlistEnabled) return true;
  const host = new URL(url).hostname.toLowerCase();
  const allowedHosts = String(options.allowedHosts || "")
    .split(/[\s,]+/)
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean)
    .map(normalizeHostPattern);
  return allowedHosts.some((pattern) => {
    if (pattern.startsWith("*.")) {
      const root = pattern.slice(2);
      return host === root || host.endsWith(`.${root}`);
    }
    return host === pattern || host.endsWith(`.${pattern}`);
  });
}

function normalizeHostPattern(pattern) {
  return pattern.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
}

function getYoudaoSignInput(text) {
  return text.length <= 20 ? text : `${text.slice(0, 10)}${text.length}${text.slice(-10)}`;
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hashBuffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function formatError(error) {
  return error instanceof Error ? error.message : "Translation failed.";
}
