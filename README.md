# VyaparSaathi

**Multilingual, Voice-Enabled AI Business Feasibility Advisor & Government Scheme Finder for Rural and Semi-Urban Women Entrepreneurs in India.**

VyaparSaathi helps aspiring and existing micro-entrepreneurs evaluate business viability in their local area. Users choose their preferred Indian language, pinpoint their village or town, enter their starting capital, and select a business category to receive a localized, modular feasibility report—complete with financial structuring, interactive catchment maps, a voice-enabled AI assistant (**Vyapar Copilot**), and a filterable directory of women-focused government and bank schemes.

---

## Key Features

- **9 Indian Languages**: Full onboarding and report support in English, Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, Marathi, and Gujarati, combining static UI translation bundles with dynamically cached backend localization.
- **Voice-Enabled Input & Copilot**: Speech-to-text powered by **Sarvam AI** (`saarika:v2.5`) with automatic browser Web Speech API fallback, enabling hands-free input in regional languages.
- **Location-Aware Catchment Mapping**: Supports **Mappls Web Maps** (when configured) with an automatic token-free **OpenStreetMap + Leaflet** fallback, plus forward/reverse geocoding via Mappls, Nominatim, and BigDataCloud.
- **6 Micro-Enterprise Categories**:
  - Tiffin & Home Food
  - Tailoring & Boutique
  - Beauty Parlour
  - Tuition & Coaching
  - Pickles, Papad & Masala
  - Handicrafts & Online Selling
- **Modular Feasibility Report**:
  - **Market & Overview**: Business summary, demographic demand chart, target customer segments, distribution channels, 5–10 km catchment map, growth opportunities, and local market insights.
  - **Strengths & Risks**: SWOT analysis and risk matrix with severity ratings and actionable mitigations.
  - **Financial Planning**: 10:90 promoter-to-loan structuring, startup cost breakdown, and repayment cashflow projections.
  - **Women Schemes Finder**: Searchable all-India directory of 12 central government and bank schemes (including PM Mudra Mahila Udyam, PMEGP, Lakhpati Didi / DAY-NRLM, PMFME, Udyogini, Stand-Up India, Cent Kalyani, SBI Stree Shakti, Mahila Coir Yojana, TREAD, Annapurna, and NLM Livestock), filterable by capital, industry, and keyword.
- **Vyapar Copilot**: Context-aware floating AI assistant synced with the active report's financials, featuring input safety guardrails and numeric groundedness validation.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript 5.5, Vite 5, Tailwind CSS 3, PostCSS, Lucide React |
| **Backend** | Node.js, Express 5, CORS, Multer, Form-Data, Node-Fetch, Dotenv |
| **AI & LLM** | Google Gemini (`gemini-2.5-flash` primary with automatic fallback models) |
| **Voice / STT** | Sarvam AI (`saarika:v2.5`) + Browser `SpeechRecognition` |
| **Maps & Geocoding** | Mappls Web Maps SDK, OpenStreetMap + Leaflet fallback, Nominatim, BigDataCloud |
| **Copilot Widget** | Vanilla JS & CSS overlay synchronized with React application state |

---

## Project Structure

```text
sih-rural-business-advisor/
├── .env.example                 # Frontend environment variable template
├── index.html
├── package.json                 # Frontend scripts & dependencies
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts               # Vite config & /api proxy to port 5000
├── scripts/
│   └── dev.mjs                  # Runs backend & frontend concurrently
├── public/
│   └── vyapar-copilot/          # Floating AI Copilot widget assets
├── backend/
│   ├── .env.example             # Backend environment variable template
│   ├── package.json             # Backend scripts & dependencies
│   ├── server.js                # Express API server (Gemini, Sarvam STT, Copilot)
│   └── data/                    # Cached UI translations & district data
└── src/
    ├── App.tsx                  # Onboarding flow & application state
    ├── Report.tsx               # Modular feasibility report container
    ├── FinancialModule.tsx      # Financial structuring & projections
    ├── FinancialCanvas.tsx
    ├── components/
    │   ├── VoiceInput.tsx
    │   ├── charts/              # Demand, price, financial & cashflow charts
    │   ├── maps/                # Mappls & Leaflet interactive maps
    │   └── women-schemes/       # All-India Women Schemes Finder
    ├── data/                    # Translations & fallback mock analysis
    ├── services/                # Geocoding, voice STT & Copilot state sync
    └── types/                   # TypeScript interfaces
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **Google Gemini API Key** (required for AI feasibility analysis and Copilot)
- **Sarvam AI API Key** (required for regional voice-to-text transcription)
- **Mappls Token / Credentials** *(optional — falls back to OpenStreetMap + Leaflet automatically)*

### 1. Install Dependencies

Install both frontend and backend dependencies:

```sh
npm install
npm --prefix backend install
```

### 2. Configure Environment Variables

Copy the example environment files and fill in your keys:

```sh
cp backend/.env.example backend/.env
cp .env.example .env
```

**`backend/.env`**:

```env
GEMINI_API_KEY=your_gemini_api_key
SARVAM_API_KEY=your_sarvam_api_key
PORT=5000

# Optional: Mappls REST API credentials for rural POI coverage
MAPPLS_CLIENT_ID=
MAPPLS_CLIENT_SECRET=

# Optional: data.gov.in API key & MSME Udyam resource UUID
DATA_GOV_IN_API_KEY=
UDYAM_RESOURCE_ID=
```

**`.env` (Frontend, optional)**:

```env
VITE_MAPPLS_TOKEN=
```

> **Security Note:** Never expose `GEMINI_API_KEY` or `SARVAM_API_KEY` in frontend environment variables. Keep all secret keys in `backend/.env`.

### 3. Run Locally

Start both the Express backend (port `5000`) and Vite frontend (port `5173`) with a single command:

```sh
npm run dev
```

The Vite development server automatically proxies `/api/*` requests to `http://localhost:5000`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts both backend (`server.js`) and frontend (`vite`) concurrently |
| `npm run dev:frontend` | Starts only the Vite development server |
| `npm run build` | Builds the frontend production bundle into `dist/` |
| `npm run preview` | Previews the production frontend build locally |
| `npm run lint` | Runs ESLint across the repository |
| `npm run typecheck` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm --prefix backend start` | Starts the Express backend server standalone |

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check reporting server status and configured services |
| `POST` | `/api/advice` | Generates a structured AI business feasibility report for an Indian location |
| `POST` | `/api/copilot-chat` | Handles context-aware Vyapar Copilot Q&A with financial groundedness checks |
| `GET` | `/api/copilot-config` | Returns cached/generated localized UI strings for Vyapar Copilot |
| `POST` | `/api/stt` | Transcribes audio via Sarvam AI across supported Indian languages |
| `POST` | `/api/voice-to-text` | Multipart audio upload endpoint for voice-to-text transcription |
| `POST` | `/api/translate-ui` | Dynamically translates and caches UI strings for target languages |

---

## Deployment

- **Backend**: Deploy `backend/` as a Node.js web service (`npm install` / `npm start`) with `/api/health` as the health check path and `GEMINI_API_KEY` / `SARVAM_API_KEY` configured in environment variables.
- **Frontend**: Run `npm run build` to generate static assets in `dist/`. Set `VITE_API_BASE_URL` if the frontend is hosted on a different origin than the backend.
