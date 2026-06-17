# Deployment Guide

This is a static site once built (`npm run build` produces a `dist/` folder) — it can be hosted for free almost anywhere. Three good options below.

---

## Option A — Vercel (simplest, recommended)

1. Push this folder to a GitHub repository (e.g. under `github.com/poweressien`).
2. Go to [vercel.com](https://vercel.com) → sign in with GitHub → **Add New Project**.
3. Select your repo. Vercel auto-detects Vite — leave defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. You'll get a live URL in under a minute (e.g. `godspower-portfolio.vercel.app`).
5. Optional: add a custom domain under Project → Settings → Domains.

---

## Option B — Netlify

1. Push this folder to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Connect your repo. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy site**.

---

## Option C — Render (static site)

Since you already use Render for your Django projects, this keeps everything in one dashboard:

1. Push this folder to GitHub.
2. In the Render dashboard: **New** → **Static Site**.
3. Connect the repo. Set:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
4. Click **Create Static Site**.

---

## Before you deploy — checklist

- [ ] Added `public/images/avatar.jpg` (or accepted the illustrated avatar fallback)
- [ ] Added `public/resume.pdf`
- [ ] Updated the canonical URL placeholder in `index.html` to your real domain
- [ ] Ran `npm run build` locally with no errors
- [ ] Double-checked all links in `src/data/portfolioData.js` are correct

## After you deploy

- Test the site on a real phone (not just browser dev tools) — check the mobile menu, theme toggle, and contact form.
- Share the link and ask 2–3 people for quick feedback before putting it on your CV/LinkedIn.
