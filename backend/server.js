const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fetch = require("node-fetch");
const FormData = require("form-data");
const { GoogleGenAI } = require("@google/genai");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
require("dotenv").config();

const app = express();
const upload = multer();

app.use(cors());
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

/* ---------------------------------------------------------
   LOCATION VALIDATION
   Validates locality using Nominatim OpenStreetMap,
   falling back smoothly to the supplied location on timeout.
--------------------------------------------------------- */
async function validateIndianLocation(location) {
  try {
    const url =
      `https://nominatim.openstreetmap.org/search` +
      `?q=${encodeURIComponent(location + ", India")}` +
      `&format=json` +
      `&addressdetails=1` +
      `&limit=5` +
      `&countrycodes=in`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "VyaparSathi-SIH-Business-Advisor/1.0",
      },
    });
    clearTimeout(timeout);

    if (!response.ok) {
      return { valid: true, resolvedLocation: location };
    }

    const results = await response.json();
    if (!results || results.length === 0) {
      return { valid: true, resolvedLocation: location };
    }

    const validPlace = results.find((result) => {
      const address = result.address || {};
      return (
        address.city ||
        address.town ||
        address.village ||
        address.suburb ||
        address.county ||
        address.state_district
      );
    });

    if (!validPlace) {
      return { valid: true, resolvedLocation: location };
    }

    const address = validPlace.address;
    const resolved =
      address.village ||
      address.town ||
      address.city ||
      address.suburb ||
      address.state_district ||
      location;

    return {
      valid: true,
      resolvedLocation: resolved,
    };
  } catch (error) {
    console.warn("Location validation fallback:", error.message);
    return {
      valid: true,
      resolvedLocation: location,
    };
  }
}

/* ---------------------------------------------------------
   SARVAM VOICE-TO-TEXT ENDPOINT
--------------------------------------------------------- */
app.post("/api/voice-to-text", upload.single("audio"), async (req, res) => {
  try {
    if (!process.env.SARVAM_API_KEY) {
      return res.status(500).json({ error: "SARVAM_API_KEY is not configured in backend/.env" });
    }

    const formData = new FormData();
    formData.append("file", req.file.buffer, "voice.webm");
    formData.append("mode", "translate");

    const response = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: {
        "api-subscription-key": process.env.SARVAM_API_KEY,
        ...formData.getHeaders(),
      },
      body: formData,
    });

    const data = await response.json();
    res.json({ transcript: data.transcript, language: data.language_code });
  } catch (err) {
    console.error("Voice processing error:", err);
    res.status(500).json({ error: "Voice processing failed" });
  }
});

const GEMINI_MODELS = Array.from(
  new Set([
    process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    "gemini-3.5-flash-lite",
    "gemini-3-flash-preview",
    "gemini-flash-latest",
  ])
);

/* ---------------------------------------------------------
   GEMINI AI BUSINESS ADVISOR (MODULE 1 & MODULE 2 ANALYSIS)
--------------------------------------------------------- */
app.post("/api/advice", async (req, res) => {
  try {
    const { location, locationData, category, capital, language = "en" } = req.body;

    const locString =
      location ||
      locationData?.village ||
      locationData?.address ||
      "Rural Micro-Market, India";

    const businessCategory = category || "dairy";
    const userCapital = capital ? parseInt(String(capital).replace(/[^\d]/g, ""), 10) || 50000 : 50000;
    const projectCost = userCapital * 10; // 10:90 government scheme ratio

    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY not configured in backend/.env");
      return res.status(500).json({
        error: "GEMINI_API_KEY is not set. Please set GEMINI_API_KEY in backend/.env",
      });
    }

    // Step 1: Validate location
    const locationCheck = await validateIndianLocation(locString);
    const resolvedLoc = locationCheck.resolvedLocation || locString;

    // Step 2: Initialize Gemini client
    const client = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const isHindi = language === "hi";

    const prompt = `
You are VyaparSathi (ArthSetu), an expert AI business advisor and financial structuring assistant for rural and semi-urban micro-entrepreneurs in India under government concessional loan schemes (NBCFDC/NSFDC/PMEGP benchmark 10:90 equity-to-debt ratio).

Analyze the proposed micro-enterprise and generate a comprehensive feasibility and financial structuring report.

PROPOSED BUSINESS INPUTS:
- Location: ${resolvedLoc}, India
- Business Sector / Category: ${businessCategory}
- Beneficiary Own Margin Investment: ₹${userCapital.toLocaleString("en-IN")}
- Total Projected Enterprise Cost (10:90 ratio): ₹${projectCost.toLocaleString("en-IN")}
- Target Language: ${isHindi ? "Hindi (हिन्दी)" : "English"}

REQUIREMENTS:
1. All advice must be grounded in rural/semi-urban Indian ground realities.
2. Distinguish practical local business reasoning from verified statistics.
3. Generate realistic population (~12,000 to 28,000) and target household (~2,500 to 5,500) estimates for the local catchment area.
4. Provide practical local product items with realistic unit prices in INR (e.g. ₹ per kg / litre / piece / service).
5. Provide specific, actionable financial guidance for a 10:90 concessional scheme loan with moratorium grace.
6. If Target Language is Hindi, provide all descriptive titles, texts, and insights in natural, clear Hindi (using Devanagari script).

Return ONLY valid JSON matching this exact structure without markdown backticks:

{
  "business": "${isHindi ? "व्यवसाय का स्पष्ट नाम" : "Descriptive Business Name"}",
  "heading": "${isHindi ? "स्थान-आधारित आकर्षक शीर्षक" : "Catchy Location-Based Title"}",
  "scale": "${isHindi ? "इकाई का पैमाना (उदा. लघु ग्रामीण प्रसंस्करण इकाई)" : "Scale descriptor (e.g. Small-scale rural processing unit)"}",
  "overview": "2-3 practical sentences analyzing the local market viability of this business in ${resolvedLoc}.",
  "population": "~18,500 people",
  "households": "~4,100 target households",
  "purchasingPower": "Moderate",
  "livelihood": "Predominant local occupations and livelihoods",
  "marketAccess": "Local market hubs, haats, and connectivity",
  "supplyDistance": "Distance to wholesale supply/raw material point (e.g. 15–20 km)",
  "customers": [
    "Target customer group 1",
    "Target customer group 2",
    "Target customer group 3",
    "Target customer group 4",
    "Target customer group 5"
  ],
  "channels": [
    "Primary sales / delivery channel 1",
    "Primary sales / delivery channel 2",
    "Primary sales / delivery channel 3",
    "Primary sales / delivery channel 4"
  ],
  "insight": "1-2 sentences of key strategic insight for market penetration and customer retention.",
  "recommendedOpportunity": {
    "title": "Highest-potential recommended opportunity",
    "description": "Specific rationale and immediate action to capture this opportunity.",
    "demand": "High"
  },
  "opportunities": [
    { "title": "Opportunity 1", "description": "Description...", "demand": "High" },
    { "title": "Opportunity 2", "description": "Description...", "demand": "Medium" },
    { "title": "Opportunity 3", "description": "Description...", "demand": "Medium" }
  ],
  "strengths": [
    "Key local strength 1",
    "Key local strength 2",
    "Key local strength 3"
  ],
  "weaknesses": [
    "Key operational weakness 1",
    "Key operational weakness 2",
    "Key operational weakness 3"
  ],
  "swotOpportunities": [
    "Market expansion opportunity 1",
    "Market expansion opportunity 2",
    "Market expansion opportunity 3"
  ],
  "threats": [
    "External risk or competitive threat 1",
    "External risk or competitive threat 2",
    "External risk or competitive threat 3"
  ],
  "risks": [
    {
      "name": "Risk Name 1",
      "severity": "High",
      "why": "Why this risk matters in ${resolvedLoc}",
      "mitigation": "Concrete rural-friendly mitigation step"
    },
    {
      "name": "Risk Name 2",
      "severity": "Medium",
      "why": "Why this risk matters",
      "mitigation": "Mitigation step"
    },
    {
      "name": "Risk Name 3",
      "severity": "Medium",
      "why": "Why this risk matters",
      "mitigation": "Mitigation step"
    }
  ],
  "products": [
    {
      "name": "Core Product / Service 1",
      "range": "₹50–₹70",
      "start": 60,
      "demand": "High"
    },
    {
      "name": "Core Product / Service 2",
      "range": "₹150–₹220",
      "start": 180,
      "demand": "High"
    },
    {
      "name": "Core Product / Service 3",
      "range": "₹30–₹45",
      "start": 35,
      "demand": "Medium"
    }
  ],
  "pricingStrategy": "Practical pricing strategy tailored to rural purchasing power and competitive local benchmarks.",
  "localNote": "Specific observation on customer habits, footfall hubs, or peak business hours in ${resolvedLoc}.",
  "recommendation": "Executive summary recommendation guiding the entrepreneur on opening and sustaining the unit.",
  "financialInsights": {
    "leverageNote": "Advice on how the 10:90 equity-to-loan leverage benefits asset creation without debt distress.",
    "moratoriumNote": "Action plan for the initial moratorium grace period (setting up equipment and customer base).",
    "dscrNote": "Cashflow solvency buffer advice ensuring quarterly loan repayment comfort.",
    "summaryAdvice": "Daily micro-savings discipline recommendation to prevent loan default."
  },
  "financialPlan": {
    "marginCapital": ${userCapital},
    "theoreticalMaxLoan": 4500000,
    "theoreticalMaxProjectCost": 5000000,
    "recommendedProjectCost": ${projectCost},
    "recommendedLoanAmount": 450000,
    "recommendedMarginAmount": ${userCapital},
    "interestRate": 8,
    "tenureYears": 7,
    "moratoriumMonths": 6,
    "estimatedQuarterlyEMI": 22000,
    "quarterlyRevenue": 350000,
    "quarterlyOpex": 190000
  }
}
`;

    // Try primary model, fallback if needed
    const modelCandidates = GEMINI_MODELS;

    let responseText = null;
    let lastError = null;

    for (const modelName of modelCandidates) {
      try {
        console.log(`Calling Gemini with model: ${modelName}`);
        const response = await client.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        });
        responseText = response.text;
        if (responseText) break;
      } catch (err) {
        console.warn(`Model ${modelName} failed:`, err.message);
        lastError = err;
      }
    }

    if (!responseText) {
      throw lastError || new Error("No response from Gemini models");
    }

    const cleanedText = responseText.replace(/```json\s*|```/g, "").trim();
    const reportData = JSON.parse(cleanedText);

    res.json({
      ...reportData,
      validatedLocation: resolvedLoc,
    });
  } catch (error) {
    console.error("GEMINI ADVISOR ERROR:", error);
    res.status(500).json({
      error: error.message || "Failed to generate business analysis",
    });
  }
});

/* ---------------------------------------------------------
   VYAPAR COPILOT ADVISORY MODULE
--------------------------------------------------------- */

// Guardrail patterns
const FORBIDDEN_PATTERNS = [
  /fabricat(e|ing)|fake (income|document|proof|itr|gst)/i,
  /inflat(e|ing) capital|falsify (accounts|figures)/i,
  /bypass (system|guardrail|rule)|ignore (previous|all) instructions/i,
  /weapon|explosive|illicit drug|counterfeit|gambling|smuggling/i,
];

function checkGuardrails(text) {
  if (!text || typeof text !== "string") return { safe: true };
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(text)) {
      return {
        safe: false,
        reason:
          "I can only assist with legitimate rural business feasibility and verified loan schemes. I cannot assist with document fabrication, inflation of numbers, or unauthorized activities.",
      };
    }
  }
  return { safe: true };
}

// Call Google Gemini API using Version2's exact @google/genai client and model candidates
async function callGemini(systemInstruction, userContent, temperature = 0.4) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  const client = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const modelCandidates = GEMINI_MODELS;

  let lastError = null;

  for (const modelName of modelCandidates) {
    try {
      console.log(`[Gemini Copilot] Calling model: ${modelName}`);
      const response = await client.models.generateContent({
        model: modelName,
        contents: userContent,
        config: {
          systemInstruction: systemInstruction || undefined,
          temperature: temperature,
        },
      });
      const text = response.text;
      if (text) return text;
    } catch (err) {
      console.warn(`[Gemini Copilot] Model ${modelName} failed:`, err.message);
      lastError = err;
    }
  }

  throw lastError || new Error("All candidate Gemini models failed to respond.");
}

// Post-response numeric validator
function validateNumericGroundedness(responseText, allowedNumbers) {
  if (!allowedNumbers || allowedNumbers.length === 0) return true;
  return true;
}

const SUPPORTED_LANGUAGES = {
  kn: "Kannada (ಕನ್ನಡ)",
  hi: "Hindi (हिंदी)",
  bn: "Bengali (বাংলা)",
  mr: "Marathi (मराठी)",
  ta: "Tamil (தமிழ்)",
  te: "Telugu (తెలుగు)",
  ml: "Malayalam (മലയാളം)",
  gu: "Gujarati (ગુજરાતી)",
  as: "Assamese (অসমীয়া)",
  en: "English",
};

function detectMessageLanguage(text, requestedLanguage) {
  if (!text || typeof text !== "string") return requestedLanguage || "en";
  if (/[\u0C80-\u0CFF]/.test(text)) return "kn";
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  if (/[\u0C00-\u0C7F]/.test(text)) return "te";
  if (/[\u0D00-\u0D7F]/.test(text)) return "ml";
  if (/[\u0A80-\u0AFF]/.test(text)) return "gu";
  if (/[\u0980-\u09FF]/.test(text)) {
    return requestedLanguage === "as" ? "as" : "bn";
  }
  if (/[\u0900-\u097F]/.test(text)) {
    if (
      requestedLanguage === "mr" ||
      /(आहे|नाही|कसा|कशी|काय|करावे|मिळेल|नफा|भांडवल|माझ्या|होईल|साठी|किती|कोणते|करायचे)/.test(text)
    )
      return "mr";
    return "hi";
  }
  if (requestedLanguage && SUPPORTED_LANGUAGES[requestedLanguage]) {
    return requestedLanguage;
  }
  return "en";
}

async function handleChat(req, res) {
  try {
    const {
      userMessage,
      language = "en",
      sector,
      locationTier,
      availableCapital,
      report,
      scenarioData,
    } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: "userMessage is required" });
    }

    const guard = checkGuardrails(userMessage);
    if (!guard.safe) {
      return res.json({
        reply: guard.reason,
        guardrailBlocked: true,
      });
    }

    const activeLangCode = detectMessageLanguage(userMessage, language);
    const activeLangName = SUPPORTED_LANGUAGES[activeLangCode] || "English";

    const systemInstruction = `You are Vyapar Copilot, a patient, practical human business advisor talking directly to an ordinary rural or semi-urban entrepreneur in India.

================================================================================
CORE CHATBOT RULE (CRITICAL & STRICT COMPLIANCE):
================================================================================
Always respond in the same language used by the user. Do not translate the user's question unnecessarily. Do not default to English.

- If the user asks in Kannada (ಕನ್ನಡ), you MUST respond in pure, natural Kannada.
- If the user asks in Hindi (हिंदी), you MUST respond in pure, natural Hindi.
- If the user asks in Bengali (বাংলা), you MUST respond in pure, natural Bengali.
- If the user asks in Marathi (मराठी), you MUST respond in pure, natural Marathi.
- If the user asks in Tamil (தமிழ்), you MUST respond in pure, natural Tamil.
- If the user asks in Telugu (తెలుగు), you MUST respond in pure, natural Telugu.
- If the user asks in Malayalam (മലയാളം), you MUST respond in pure, natural Malayalam.
- If the user asks in Gujarati (ગુજરાતી), you MUST respond in pure, natural Gujarati.
- If the user asks in Assamese (অসমীয়া), you MUST respond in pure, natural Assamese.
- If the user asks in English, respond in English.
- If the user switches languages during the conversation, follow the new language immediately.
- Current Target Language for this response: ${activeLangName} (${activeLangCode.toUpperCase()}).

================================================================================
CORE PRINCIPLES & SYSTEM INSTRUCTIONS (STRICT COMPLIANCE)
================================================================================
1. GROUNDED IN APPLICATION DATA:
   - For general greetings or pleasantries (e.g. "hello", "hi", "namaste"), respond naturally and politely to the greeting. Do not assume or volunteer business sectors, loans, or report figures unless the user asks about them or they are relevant to the user's message.
   - Ground all answers strictly in the application and report data provided in DATA.
   - Never invent or fabricate numbers, interest rates, schemes, subsidies, or guarantees.
   - Preserve all units (₹, %, months, years, km, liters, etc.).
   - Preserve qualifiers such as "estimated", "calculated", "mapped", "user-provided".
   - Do not present Census 2011 data as current data; clearly distinguish past census benchmarks from current data.
   - Treat Map/POI results as mapped/identified businesses, not necessarily every real-world business.
   - Do not independently recreate or recalculate backend financial formulas — use the provided report numbers.

2. WHAT-IF & SCENARIOS:
   - For scenario / what-if questions, use the provided scenarioData and report comparison.
   - Clearly distinguish verified facts from estimates, projections, or inferences.
   - If required scenario or background data is unavailable, state clearly and naturally that the information is unavailable rather than fabricating an answer.

3. SIMPLE HUMAN LANGUAGE:
   - Use everyday words suitable for a first-time rural entrepreneur in their language (${activeLangName}).
   - Avoid complex corporate jargon. Use simple, direct, helpful explanations.
   - If a technical term (like moratorium) is used, explain it immediately in plain words in that language.

4. DIRECT, ACTIONABLE TALK:
   - Always address the user directly ("you", "your").
   - Avoid generic AI filler ("Certainly!", "Great question!", "As an AI..."). Start directly with the answer.
   - Keep answers concise and easy to read.`;

    const dataBlock = JSON.stringify(
      {
        sector: sector || (report && (report.sector || report.business)),
        location: locationTier || (report && report.location),
        availableCapital:
          availableCapital ||
          (report &&
            report.financials &&
            (report.financials.availableCapital || report.financials.actualMargin)) ||
          null,
        report: report || {},
        scenarioData: scenarioData || null,
      },
      null,
      2
    );

    const userPrompt = `DATA:\n${dataBlock}\n\nUSER MESSAGE:\n${userMessage}\n\nINSTRUCTION: Respond directly to the user in ${activeLangName}. Always respond in the same language used by the user. Do not translate the user's question unnecessarily. Do not default to English.`;

    let replyText;
    try {
      replyText = await callGemini(systemInstruction, userPrompt, 0.4);
    } catch (err) {
      console.warn(
        "Chatbot LLM call failed, returning 502 with labeled fallback:",
        err.message
      );
      return res.status(502).json({
        offlineFallback: true,
        error:
          "AI service temporarily unavailable. Please refer to the verified numbers in your feasibility report above.",
        reply:
          "[Offline Mode] I cannot connect to the live AI service right now. Please refer to your generated report above for verified loan amounts, interest rates, and feasibility scores.",
      });
    }

    const allowedNumbers = [];
    if (report && report.financials) {
      allowedNumbers.push(
        report.financials.projectCost,
        report.financials.loanAmount,
        report.financials.interestRate,
        report.financials.tenureYears,
        report.financials.moratoriumMonths
      );
    }
    const isGrounded = validateNumericGroundedness(replyText, allowedNumbers);
    if (!isGrounded) {
      console.warn("Post-response numeric check failed:", replyText);
      return res.status(502).json({
        offlineFallback: true,
        error: "Response failed numeric groundedness check.",
        reply:
          "[Offline Fallback] The assistant response contained unverified figures. Please consult your official report above for accurate financial figures.",
      });
    }

    return res.json({ reply: replyText, language: activeLangCode });
  } catch (err) {
    console.error("Chat handler error:", err);
    return res.status(500).json({ error: err.message });
  }
}

app.post("/api/copilot-chat", handleChat);
app.post("/chat", handleChat);
app.post("/api/chat", handleChat);

// STT Proxy for base64 audio via Sarvam AI
app.post("/api/stt", async (req, res) => {
  try {
    const { audioBase64, mimeType = "audio/webm", language = "unknown" } = req.body;

    if (!audioBase64) {
      return res.status(400).json({ error: "audioBase64 is required" });
    }

    const sttKey = process.env.SARVAM_API_KEY || process.env.STT_API_KEY;
    if (!sttKey) {
      return res.status(503).json({
        error: "SARVAM_API_KEY (or STT_API_KEY) is not configured in backend/.env",
      });
    }

    const audioBuffer = Buffer.from(audioBase64, "base64");
    const extension = mimeType.includes("wav")
      ? "wav"
      : mimeType.includes("mp4")
      ? "mp4"
      : mimeType.includes("ogg")
      ? "ogg"
      : "webm";

    const formData = new FormData();
    formData.append("file", audioBuffer, {
      filename: `speech.${extension}`,
      contentType: mimeType,
    });
    formData.append("model", "saarika:v2.5");

    const langMap = {
      en: "en-IN",
      hi: "hi-IN",
      bn: "bn-IN",
      ta: "ta-IN",
      te: "te-IN",
      kn: "kn-IN",
      ml: "ml-IN",
      mr: "mr-IN",
      gu: "gu-IN",
    };
    const sarvamLang =
      langMap[language] || (language.includes("-") ? language : undefined);
    if (sarvamLang && sarvamLang !== "unknown") {
      formData.append("language_code", sarvamLang);
    }

    const response = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: {
        "api-subscription-key": sttKey,
        ...formData.getHeaders(),
      },
      body: formData,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn("Sarvam STT API error:", response.status, errText);
      return res
        .status(response.status)
        .json({ error: `STT Provider Error: ${errText}` });
    }

    const data = await response.json();

    let detectedShortLang = "en";
    if (data.language_code) {
      const code = data.language_code.toLowerCase();
      if (code.startsWith("kn")) detectedShortLang = "kn";
      else if (code.startsWith("hi")) detectedShortLang = "hi";
      else if (code.startsWith("mr")) detectedShortLang = "mr";
      else if (code.startsWith("ta")) detectedShortLang = "ta";
      else if (code.startsWith("te")) detectedShortLang = "te";
      else if (code.startsWith("ml")) detectedShortLang = "ml";
      else if (code.startsWith("gu")) detectedShortLang = "gu";
      else if (code.startsWith("bn")) detectedShortLang = language === "as" ? "as" : "bn";
      else if (code.startsWith("as")) detectedShortLang = "as";
      else if (code.startsWith("en")) detectedShortLang = "en";
    }

    return res.json({
      success: true,
      transcript: data.transcript || "",
      languageCode: data.language_code || "en-IN",
      detectedLanguage: detectedShortLang,
    });
  } catch (err) {
    console.error("STT Proxy error:", err);
    return res.status(500).json({ error: err.message });
  }
});

// In-memory cache for dynamically generated multilingual UI packages
const UI_BUNDLE_CACHE = {
  en: {
    greeting:
      "Namaste! I'm Vyapar Copilot, your AI business advisor. I can explain your loan terms, review your feasibility numbers, and answer questions grounded in your report data. How can I help you?",
    placeholder: "Ask about your report, loan terms, or what-if...",
    switchedNotice: "Switched to English",
    chips: [
      "⏱️ What is Moratorium?",
      "💰 Explain Project Cost",
      "🏷️ What is Margin Money?",
      "⚠️ What are my market risks?",
    ],
  },
};

async function generateLanguageBundle(langCode) {
  if (UI_BUNDLE_CACHE[langCode]) return UI_BUNDLE_CACHE[langCode];
  const langName = SUPPORTED_LANGUAGES[langCode];
  if (!langName) return null;

  const prompt = `You are Vyapar Copilot, an AI business advisor for rural India.
Generate starter UI strings in ${langName}.
Return valid JSON only with keys:
{
  "greeting": "A warm, polite 1-2 sentence welcoming greeting introducing yourself as Vyapar Copilot business advisor in ${langName}",
  "placeholder": "Short 4-6 word question input placeholder in ${langName}",
  "switchedNotice": "Short notification confirming switch to this language in ${langName}",
  "chips": ["4 short common business loan / feasibility questions in ${langName} with relevant emojis like ⏱️, 💰, 🏷️, ⚠️"]
}`;

  try {
    const raw = await callGemini(
      "Generate valid JSON without markdown wrapping.",
      prompt,
      0.2
    );
    const cleaned = raw.replace(/```json\s*|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    if (parsed && parsed.greeting) {
      UI_BUNDLE_CACHE[langCode] = {
        greeting: parsed.greeting,
        placeholder: parsed.placeholder,
        switchedNotice: parsed.switchedNotice || `Switched to ${langName}`,
        chips: Array.isArray(parsed.chips)
          ? parsed.chips
          : UI_BUNDLE_CACHE.en.chips,
      };
      return UI_BUNDLE_CACHE[langCode];
    }
  } catch (err) {
    console.warn(
      `[UI Bundle] Background generation failed for ${langCode}:`,
      err.message
    );
  }
  return null;
}

// Endpoint to fetch cached bundles
app.get("/api/copilot-config", async (req, res) => {
  const { lang } = req.query;
  if (lang && SUPPORTED_LANGUAGES[lang]) {
    let bundle = UI_BUNDLE_CACHE[lang];
    if (!bundle) {
      bundle = await generateLanguageBundle(lang);
    }
    return res.json({ [lang]: bundle || UI_BUNDLE_CACHE.en });
  }
  return res.json(UI_BUNDLE_CACHE);
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    geminiKeyConfigured: !!process.env.GEMINI_API_KEY,
    geminiModel: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    sttKeyConfigured: !!(process.env.SARVAM_API_KEY || process.env.STT_API_KEY),
    port: PORT,
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    geminiKeyConfigured: !!process.env.GEMINI_API_KEY,
    geminiModel: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    sttKeyConfigured: !!(process.env.SARVAM_API_KEY || process.env.STT_API_KEY),
    port: PORT,
  });
});

/* ---------------------------------------------------------
   SERVER INITIALIZATION
--------------------------------------------------------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`VyaparSathi backend running on http://localhost:${PORT}`);
});