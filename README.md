# Godspower Essien — Portfolio

A premium, production-ready personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Dark/light themes, smooth animations, and a fully component-based architecture.

**Live design preview:** this matches the dark navy / blue-cyan design you already approved in chat — same sections, same animations, now as real, editable code.

---

## 1. Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Other commands:

```bash
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
npm run lint        # check code quality
```

---

## 2. Add your own files (do this first)

Two things are placeholders right now and are documented in detail right next to where they belong:

| What | Where it goes | Instructions |
|---|---|---|
| Your photo | `public/images/avatar.jpg` | `public/images/README.txt` |
| Social preview image | `public/images/og-image.jpg` | `public/images/README.txt` |
| Your resume (PDF) | `public/resume.pdf` | `public/resume-instructions.txt` |

**You don't need to touch any code for these.** Drop the files in with the exact names above and the site automatically picks them up:
- No photo yet? The Hero section shows a clean illustrated avatar instead — the site looks complete either way.
- No resume yet? The "Resume" button will 404 until you add one, so add it before sharing your link.

---

## 3. Editing content

Almost everything text-based lives in **one file**:

```
src/data/portfolioData.js
```

This includes your name, bio, skills + percentages, projects, timeline, certifications, and — importantly — **all your social links**:

```js
export const socialLinks = {
  github: 'https://github.com/poweressien',
  linkedin: 'https://www.linkedin.com/in/power-essien★🇳🇬-03a337289',
  instagram: 'https://www.instagram.com/poweressiien',
  twitter: 'https://x.com/INWEKOBONG',
  whatsapp: 'https://wa.me/2349037086084',
  email: 'mailto:essiengodspower447@gmail.com',
}
```

Change a link here once and it updates everywhere it's used (Contact section + Footer).

> Note: I dropped the tracking query parameters (`?utm_source=...`, `?igsh=...`) from the LinkedIn and Instagram URLs you sent — they're not needed for the links to work and keep things cleaner. I also used plain "WhatsApp" / "X" labels on the buttons rather than your WhatsApp display name, to keep the contact section recruiter-friendly — the link itself still goes straight to your real WhatsApp chat.

---

## 4. Project structure

```
godspower-portfolio/
├── public/                  # static files served as-is (images, resume, favicon)
├── src/
│   ├── components/
│   │   ├── common/          # Section, SectionHeading, Button, GlassCard, Preloader
│   │   ├── layout/           # Navbar, MobileMenu, Footer, ScrollProgress, BackToTop
│   │   ├── hero/              # Hero, AvatarOrbit, CircuitBackground
│   │   ├── about/, skills/, projects/, timeline/, certifications/, github/, contact/
│   ├── context/
│   │   └── ThemeContext.jsx  # dark/light mode + localStorage persistence
│   ├── data/
│   │   └── portfolioData.js  # ← all editable content lives here
│   ├── hooks/                # useTypingEffect, useScrollProgress
│   ├── utils/
│   │   └── colorMap.js       # static Tailwind class lookup per accent color
│   ├── App.jsx                # assembles every section
│   ├── main.jsx
│   └── index.css              # design tokens (CSS variables) + base styles
├── index.html                 # SEO meta tags live here
├── tailwind.config.js
└── vite.config.js
```

Every section is its own component, so you can reorder, remove, or restyle any one of them without touching the rest.

---

## 5. Customizing colors

Colors are defined once as CSS variables in `src/index.css` and mapped into Tailwind in `tailwind.config.js`. They already match your spec exactly:

| Token | Light | Dark |
|---|---|---|
| Background | `#FFFFFF` | `#0F172A` |
| Text | `#111827` | `#F8FAFC` |
| Primary | `#2563EB` | `#3B82F6` |
| Accent | `#06B6D4` | `#22D3EE` |

Change the numbers in `:root` / `.dark` inside `src/index.css` and the whole site updates — buttons, gradients, glows, everything.

---

## 6. The contact form

The form works with **zero backend** — on submit it opens the visitor's email app with your address, a subject, and their message pre-filled. No third-party signup required, and nothing silently fails.

If you'd rather collect submissions directly (no email client popup), open `src/components/contact/ContactForm.jsx` and swap the `mailto:` line for a `fetch()` POST to a service like [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) — both have free tiers and a five-minute setup.

---

## 7. Deployment

See `DEPLOYMENT.md` for step-by-step guides (Vercel, Netlify, and Render — all free for a static site like this).

Before deploying:
- [ ] Add `public/images/avatar.jpg` (optional but recommended)
- [ ] Add `public/resume.pdf`
- [ ] Update the canonical URL in `index.html` (currently a placeholder: `https://godspoweressien.dev/`) to your real deployed URL
- [ ] Run `npm run build` once locally to confirm it builds clean

---

Built for internships, software engineering roles, AI opportunities, cybersecurity opportunities, and professional networking. Good luck out there. 🚀
