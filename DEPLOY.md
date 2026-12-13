# Deploy — Supun N Gunarathna Portfolio (v5)

Source-only zip: no `node_modules`, no `dist`. You build it.

## Local preview
```bash
unzip portfolio-artcraft-hero-v5.zip
cd artcraft-hero
npm install
npm run dev        # http://localhost:5173
```

## Production build
```bash
npm run build      # output in dist/
npm run preview    # check the production build locally
```

## Deploy to Vercel (recommended)
1. Push this folder to a GitHub repo (or import the zip's folder).
2. At vercel.com/new, import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. Every push to `main` re-deploys automatically.

No environment variables are needed. The theme choice is stored in the
visitor's browser (`localStorage`, key `portfolio-theme`).

## Still needed from Supun
- A real showreel video file (or a YouTube/Vimeo link) — the site
  currently has no showreel, and no button pretends otherwise.
