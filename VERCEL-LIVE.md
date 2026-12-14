# Frontend — Vercel + Render API

## 1. Render API

1. [Blueprint deploy](https://dashboard.render.com/blueprint/new?repo=https://github.com/maruf-hasan7081/Portfolio) → service `portfolio-api`
2. **Environment**: `SEED_ADMIN_PASSWORD` (admin `maruf`), optional `EMAIL_HOST_PASSWORD`
3. **Live API:** `https://portfolio-api-7tdv.onrender.com` — test: `/api/v1/health/`

After first successful deploy, set `PORTFOLIO_SEED_ON_DEPLOY=0` in Render if you edit content only in admin.

## 2. Vercel (Next.js)

**Production:** https://portfolio-psi-mocha-30.vercel.app  
**Project:** `maruf-hasan-chowdhurys-projects/portfolio` (linked via CLI / GitHub).

1. [vercel.com/new](https://vercel.com/new) → Import `maruf-hasan7081/Portfolio`
2. Framework: **Next.js** (default). Root: repository root. Build: `npm run build`
3. **Environment variable** (Production + Preview):

   ```
   NEXT_PUBLIC_API_URL=https://YOUR-SERVICE.onrender.com
   ```

4. Deploy. Open your `*.vercel.app` URL — portfolio data should load from Render (not only fallback JSON).

CORS for `*.vercel.app` is allowed on Render when `RENDER` is set (see `backend/config/settings.py`).

## 3. CLI (optional)

```powershell
cd c:\website\Portfolio
$env:NEXT_PUBLIC_API_URL = "https://YOUR-SERVICE.onrender.com"
.\scripts\vercel-live.ps1
```

## Verify

- `GET {RENDER_URL}/api/v1/portfolio/` → JSON with `profile`
- Vercel site → contact form POST to `{RENDER_URL}/api/v1/contact/` (set email env on Render for SMTP)