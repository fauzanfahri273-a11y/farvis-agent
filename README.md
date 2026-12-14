# Farvis Agent — Website & Server

Website resmi Farvis Agent (tampilan putih, logo FA) + server backend.

- `index.html` — halaman publik: fitur, model Gemini/GPT-6.2 Sol, harga Pro, unduh APK, coba chat, masuk/daftar web.
- `api/pro/generate.js` — endpoint chat AI (Gemini gratis, GPT-6.2 Sol Pro). Kunci di env vars server, tidak pernah ke browser.
- `api/pro/verify.js` — cek kode Pro.
- `api/health.js` — cek server hidup.

Env vars (di Vercel): `GEMINI_API_KEY`, `KIE_API_KEY`, `PRO_CODES`.
APK Android: https://github.com/fauzanfahri273-a11y/farvis-agent/releases
