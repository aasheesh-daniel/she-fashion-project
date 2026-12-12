# SHE FASHION JAIPUR — v2 Multi-Page Boutique Website & Live Admin Platform

Built with **React 18 + Vite 5 + React Router 6 + Tailwind CSS 3 + Framer Motion 11** and **Cloudflare Pages Functions + Cloudflare D1**.

## Quick Start (2 Commands)
```bash
npm install
npm run dev
```

* **Home:** `http://localhost:5173/`
* **Our Collection:** `http://localhost:5173/collection`
* **About:** `http://localhost:5173/about`
* **Contact:** `http://localhost:5173/contact`
* **Admin Dashboard:** `http://localhost:5173/admin`

## Admin Security & Caching
* **Rate Limiting:** Strictly limited to **10 failed password attempts** per IP (auto-locks for 30 minutes via D1 `login_attempts` table on Cloudflare and `data/db.json` locally).
* **Owner Phone Caching:** "Keep me signed in on this phone (30 days)" saves a 30-day HMAC token in device storage + supports native iPhone/Android password autofill.

## Cloudflare Pages + Cloudflare D1 Deployment
1. Push the `she-fashion` folder to GitHub.
2. Create a **D1 Database** (`she-fashion-db`) in Cloudflare Dashboard.
3. Connect GitHub to **Cloudflare Pages** (`npm run build`, output folder `dist`).
4. In **Pages → Settings → Bindings → Add → D1 Database**, set Variable Name = **`DB`** and select `she-fashion-db`.
5. In **Pages → Settings → Environment Variables**, set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SECRET`.
6. Trigger one redeploy — all SQL tables (`collection_items`, `enquiries`, `login_attempts`, `site_meta`) auto-initialize on first visit.
