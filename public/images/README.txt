HOW TO ADD YOUR OWN FILES
==========================

This folder is where the site looks for your real photo. Until you add
one, the Hero section automatically shows a clean illustrated avatar
instead — so the site works perfectly well before you upload anything.

1) YOUR PROFILE PHOTO
   - Save your photo as exactly:  avatar.jpg
   - Drop it directly in this folder (public/images/avatar.jpg)
   - Best results: a square photo, at least 500x500px, good lighting,
     plain or blurred background.
   - That's it — no code changes needed. The Hero section checks for
     this file automatically and swaps the illustration for your photo
     the moment it exists.
   - Prefer PNG or WEBP? Open src/components/hero/AvatarOrbit.jsx and
     change the `src="/images/avatar.jpg"` line to match your filename.

2) SOCIAL PREVIEW IMAGE (used when your link is shared on WhatsApp,
   LinkedIn, X/Twitter, etc.)
   - Save an image as exactly:  og-image.jpg
   - Recommended size: 1200x630px
   - Drop it in this folder (public/images/og-image.jpg)
   - This is already wired up in index.html — nothing else to change.

3) PROJECT SCREENSHOTS (optional)
   - If you'd like thumbnails on your project cards later, add images
     here (e.g. project-2048.jpg) and reference them inside
     src/data/portfolioData.js under the relevant project entry, then
     render an <img> in src/components/projects/ProjectCard.jsx.

Your resume goes in a different spot — see public/resume-instructions.txt
(or just replace public/resume.pdf directly).
