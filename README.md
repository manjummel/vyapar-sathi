# VyaparSaathi

## Local development

1. Install the frontend and API dependencies:

   ```sh
   npm install
   npm --prefix backend install
   ```

2. Copy `backend/.env.example` to `backend/.env` and set `GEMINI_API_KEY`.
   Keep this key on the backend only.

3. Start both the Vite frontend and the Gemini API:

   ```sh
   npm run dev
   ```

The Vite development proxy sends `/api/advice` to the backend on port 5000.
