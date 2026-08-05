# Pennant - Landing Page

Full-scroll marketing landing for Pennant, matching the Paper design (static `#101F18` background, exported phone mockups, App Store QR CTAs). See `docs/plans/2026-07-06-001-feat-pennant-full-landing-redesign-plan.md`.

## Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Optional env for local dev (production builds require this):

```bash
export VITE_APP_STORE_URL="https://apps.apple.com/app/your-app-id"
```

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production bundle to `dist/`
- `npm run preview` — serve `dist/`
- `npm test` — Vitest

## Fonts

- **Display:** `Job Clarendon Variable` is referenced from `/fonts/JobClarendon-Variable.woff2`. Add your licensed file under `public/fonts/` (see `public/fonts/README.txt`). Until then, **Fraunces** from Google Fonts (linked in `index.html`) is the fallback.
- **Section labels:** Inter (Google Fonts, linked in `index.html`).

## Routes

- `/` — landing page
- `/privacy` — privacy policy (boilerplate copy in `src/privacyCopy.ts`)

## Deploy on Cloudflare Pages

This site is a static Vite build. Use **[Cloudflare Pages](https://developers.cloudflare.com/pages/)** (the Pages product under the same Cloudflare account as DNS/CDN — not “Cloudflare the homepage” as a host by itself).

1. Push this repo to GitHub or GitLab.
2. In the Cloudflare dashboard: **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo and set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (repository root)
4. Under **Environment variables** (production), add **`NODE_VERSION`** = `22` (or rely on the repo `.nvmrc`) and **`VITE_APP_STORE_URL`** = your App Store listing URL.
5. Save and deploy. Assign your domain under the project’s **Custom domains** when ready.

Optional: install [Wrangler](https://developers.cloudflare.com/workers/wrangler/) and run `npx wrangler pages deploy dist` for manual uploads without Git.

**Wrangler / Workers Static Assets:** If your build uses `wrangler deploy` with `assets.not_found_handling: "single-page-application"`, do **not** add a catch-all `/* → /index.html` rule in `_redirects` — Cloudflare rejects it as an infinite loop. SPA fallback is already handled by that Wrangler setting.

## Deploy via GitHub Actions (pennt.app)

Production deploys run from `.github/workflows/deploy.yml` on pushes to `main`. Add these repository secrets first:

| Secret | Where to get it |
|--------|-----------------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare dashboard → My Profile → API Tokens → create token with **Workers Scripts: Edit** and **Account Settings: Read** |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → any zone → Overview → Account ID (right column) |

`wrangler.jsonc` binds `pennt.app` and `www.pennt.app` as custom domains on the `pennant` Worker. After secrets are set, merge to `main` or run the workflow manually from the Actions tab.

Manual deploy from your machine:

```bash
npm run deploy
```
