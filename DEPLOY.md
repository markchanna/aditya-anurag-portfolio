# Deploy — GitHub → Vercel

Three steps. Two minutes. Live on the public internet.

---

## 1 · Push to GitHub

The repository is already initialized locally with an initial commit on `main`.

### Option A — using the GitHub website

1. Go to <https://github.com/new>
2. **Repository name:** `aditya-portfolio` (any name works)
3. **Visibility:** Private or Public — your call
4. **Do NOT** tick *"Add a README"* or *".gitignore"* or *"License"* — the repo already has those.
5. Click **Create repository**.
6. Copy the HTTPS URL it shows (e.g. `https://github.com/<you>/aditya-portfolio.git`).
7. From this folder, run:

   ```bash
   git remote add origin https://github.com/<you>/aditya-portfolio.git
   git branch -M main
   git push -u origin main
   ```

### Option B — using the GitHub CLI

If you have `gh` installed (`winget install GitHub.cli`):

```bash
gh auth login
gh repo create aditya-portfolio --source=. --private --push
```

---

## 2 · Import to Vercel

1. Go to <https://vercel.com/new>
2. Sign in with the same GitHub account.
3. Find **aditya-portfolio** in the import list → **Import**.
4. Vercel auto-detects Next.js. Defaults are correct:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** `.next`
5. (Optional) Add environment variable:
   - `NEXT_PUBLIC_SITE_URL` = `https://<your-vercel-domain>.vercel.app` (or your custom domain)
6. Click **Deploy**.

Vercel runs `npm install` → `next build` → ships it. Live URL appears in ~60 seconds.

---

## 3 · Custom domain (optional)

1. In the Vercel project → **Settings** → **Domains** → add your domain.
2. Update the registrar's DNS as Vercel instructs (A or CNAME).
3. Update `SITE.url` in [`constants/content.ts`](./constants/content.ts) to match — controls canonical URL in metadata, OG, sitemap, robots and JSON-LD.
4. Commit + push — Vercel redeploys automatically.

---

## What you get out of the box

- **Edge CDN** for all static assets.
- **Automatic image optimization** for the Unsplash photos + local portraits + brand logos.
- **Per-route static generation** — every case study (`/work/<slug>`) is pre-rendered.
- **Preview deployment per pull-request** — branch → automatic preview URL.
- **Built-in analytics** — toggle on in the Vercel dashboard.

---

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run build        # production build
npm start            # serve the production build
```

---

## Updating content

Almost all copy lives in [`constants/content.ts`](./constants/content.ts).
Brand logos sit in [`public/logos/`](./public/logos/).
Portraits sit in [`public/`](./public/) (`hero.png`, `about.png`, `contact.png`).

Edit → commit → push. Vercel redeploys on every push to `main`.
