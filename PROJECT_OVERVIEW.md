# HerVenture — Rural Women Business Advisor

## Project Summary
HerVenture is a multilingual, AI-assisted business feasibility and government scheme advisory web application built for rural and semi-urban women entrepreneurs in India. Users select their preferred language, location, available capital, and business category to receive a localized feasibility report divided into simple modules, alongside a voice-enabled AI assistant (Vyapar Copilot) and a filterable all-India Women Entrepreneur Schemes Finder.

*(Note: Local competitor mapping is maintained as a separate module.)*

---

## Tech Stack
- **Frontend**: React 18, TypeScript 5.5, Vite 5, Tailwind CSS 3, PostCSS, Lucide React
- **Backend**: Node.js, Express 5, CORS, Multer, Form-Data, Node-Fetch, Dotenv
- **AI & LLM**: Google Gemini (`gemini-2.5-flash` primary, with `gemini-2.5-flash-lite`, `gemini-flash-latest`, `gemini-3-flash-preview` fallbacks)
- **Voice / Speech-to-Text**: Sarvam AI (`saarika:v2.5`) + Browser Web Speech API (`SpeechRecognition`)
- **Maps & Geocoding**: Mappls Web Maps SDK with automatic OpenStreetMap + Leaflet fallback, Nominatim, and BigDataCloud reverse geocoding
- **Copilot Widget**: Vanilla JavaScript and CSS floating overlay synced with React state

---

## End-to-End User Flow

1. **Language Selection**
   - 9 Indian languages: English, Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati.
   - UI strings are served from static translation bundles, while Copilot UI localization is dynamically generated and cached by the backend.

2. **Location Input**
   - Users can type an address manually (forward geocoded via Mappls or Nominatim), drop a pin on an interactive map, use voice input, or auto-detect GPS coordinates (reverse geocoded to village/town, district, and state).

3. **Available Capital**
   - Users enter their starting capital in INR or pick a preset amount (₹10,000, ₹50,000, ₹1,00,000, ₹5,00,000).

4. **Business Category**
   - 6 women-prevalent micro-enterprise categories:
     1. Tiffin and home food
     2. Tailoring and boutique
     3. Beauty parlour
     4. Tuition and coaching
     5. Pickles, papad and masala
     6. Handicrafts and online selling

5. **AI Feasibility Report & Modular Interface**
   - The frontend sends inputs to the backend `/api/advice` endpoint, which validates the Indian location and prompts Gemini to return a structured JSON feasibility study (falling back to offline templates if needed).
   - Computed financial metrics (10:90 promoter-to-loan structuring) and report context are synced to Vyapar Copilot.
   - The report is split into simplified modules for ease of use:
     - **Module 1 — Market & Overview**: Business overview, demographic demand chart, target customer groups, distribution channels, 5–10 km catchment map, growth opportunities, and local market insights.
     - **Module 2 — Strengths & Risks**: SWOT analysis wheel and risk matrix with severity ratings and mitigations.
     - **Module 3 — Women Schemes Finder**: Searchable all-India directory of 12 central and bank schemes (PM Mudra Mahila Udyam, PMEGP Rural Women 35% subsidy, Lakhpati Didi / DAY-NRLM, PMFME, Udyogini, Stand-Up India, Cent Kalyani, SBI Stree Shakti, Mahila Coir Yojana, TREAD, Annapurna, NLM Livestock) filtered by capital, industry, and keyword.

---

## System Architecture

### Frontend
- **Onboarding & State**: Manages the 4-step input flow, geolocation, voice recognition, and API submission.
- **Report Modules**: Renders modular feasibility views, demographic charts, interactive catchment maps, and the Women Schemes Finder.
- **Maps Layer**: Supports Mappls Web Maps when a token is configured and automatically falls back to token-free OpenStreetMap + Leaflet.
- **Services**: Handles forward/reverse geocoding, voice recording/STT, and Copilot context synchronization.

### Backend (Express Server)
- **Location Validation**: Verifies user-entered localities against OpenStreetMap Nominatim (India country-restricted).
- **AI Business Advisor (`/api/advice`)**: Generates structured market feasibility JSON using Gemini.
- **Vyapar Copilot (`/api/copilot-chat`)**: Context-aware Q&A with input safety guardrails and post-response numeric groundedness validation against report financials.
- **Voice Transcription (`/api/stt`, `/api/voice-to-text`)**: Proxies audio to Sarvam AI with language mapping across all 9 supported Indian languages.
- **Dynamic Localization (`/api/copilot-config`)**: Generates and caches localized Copilot UI strings per language.
- **Health Check (`/api/health`)**: Reports server status and configured API keys/models.

---

## Project File Structure

```text
sih-rural-business-advisor/
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── PROJECT_OVERVIEW.md
├── README.md
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   └── data/
│       └── udyam-districts.csv
├── public/
│   ├── logo.png
│   └── vyapar-copilot/
│       ├── vyapar-copilot.css
│       ├── vyapar-copilot.js
│       └── assets/
│           └── vyapar-copilot-logo.svg
├── scripts/
│   └── dev.mjs
└── src/
    ├── App.tsx
    ├── FinancialCanvas.tsx
    ├── FinancialModule.tsx
    ├── index.css
    ├── main.tsx
    ├── Report.tsx
    ├── vite-env.d.ts
    ├── assets/
    │   ├── images.png
    │   └── logo.png
    ├── components/
    │   ├── VoiceInput.tsx
    │   ├── charts/
    │   │   ├── CompetitorDensityChart.tsx
    │   │   ├── DemographicDemandChart.tsx
    │   │   ├── FinancialBreakdownChart.tsx
    │   │   ├── PriceComparisonChart.tsx
    │   │   └── RepaymentCashflowChart.tsx
    │   ├── common/
    │   │   └── ProgressBar.tsx
    │   ├── competitor-analysis/
    │   │   └── CompetitorAnalysisSection.tsx
    │   ├── lab/
    │   │   └── ComponentLab.tsx
    │   ├── maps/
    │   │   ├── AnalysisMap.tsx
    │   │   ├── leafletFallback.ts
    │   │   ├── LocationPickerMap.tsx
    │   │   ├── MapComponent.tsx
    │   │   └── MapplsSearchInput.tsx
    │   └── women-schemes/
    │       └── WomenSchemesSection.tsx
    ├── data/
    │   ├── mockAnalysis.ts
    │   └── translations.ts
    ├── services/
    │   ├── geocoding.ts
    │   ├── voiceService.ts
    │   └── vyaparSync.ts
    └── types/
        └── advisory.ts
```

---

## Configuration & Deployment
- **Frontend Environment Variables**: `VITE_MAPPLS_TOKEN` (optional; falls back to OpenStreetMap), `VITE_API_BASE_URL` (for cross-origin production deployments).
- **Backend Environment Variables**: `GEMINI_API_KEY`, `SARVAM_API_KEY`, `GEMINI_MODEL` (optional), `PORT` (defaults to 5000).
- **Local Development**: Single command (`npm run dev`) launches both the Express backend (port 5000) and Vite frontend (port 5173) with `/api` proxying.
- **Production Deployment**: Backend deploys as a Node Web Service on Render (`npm install` / `npm start`, health check `/api/health`); frontend builds to static assets via Vite (`npm run build`).
