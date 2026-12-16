# Farvis Agent — Website & Server

Website resmi Farvis Agent (tampilan putih, logo FA) + server backend.

- `index.html` — halaman publik: fitur, model Gemini/GPT-6.2 Sol, harga Pro, unduh APK, coba chat, masuk/daftar web.
- `api/pro/generate.js` — endpoint chat AI (Gemini gratis, GPT-6.2 Sol Pro). Kunci di env vars server, tidak pernah ke browser.
- `api/pro/verify.js` — cek kode Pro.
- `api/health.js` — cek server hidup.

Env vars (di Vercel): `GEMINI_API_KEY`, `KIE_API_KEY`, `PRO_CODES`, `META_APP_ID`, `META_APP_SECRET`, `META_THREADS_APP_ID`, `META_THREADS_APP_SECRET`, `META_TOKEN_ENCRYPTION_KEY` (opsional), `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (opsional).
APK Android: https://github.com/fauzanfahri273-a11y/farvis-agent/releases

## Aturan tetap (Bos Fahri, 16 Des 2026)
Setiap Farvis Agent update versi/fitur, website ini juga diperbarui mengikuti versi dan fitur terbaru: tombol Unduh APK ke rilis terbaru, daftar fitur, tujuh model berlogo, foto tampilan, harga, dan tulisan jujur (tanpa janji "segera hadir", tanpa emoji stiker, pakai ikon garis). File verifikasi Google tidak boleh dihapus.
