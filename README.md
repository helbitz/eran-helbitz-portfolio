# Eran Helbitz — Developer Portfolio

A framework-free developer portfolio built with Vite + TypeScript — AI-assisted
development, human-reviewed. Dark, technical, cinematic — built like a premium
product site, not a résumé template.

**Source of truth:** `Eran_Helbitz_CV_Compatible.pdf`. Name, title, contact
details, role history, education, military service, languages and every
technology in the site come from that CV. The wireframe visuals are explicitly
illustrative placeholders (the CV contains no screenshots or repository links).

**Stack:** Vite · TypeScript · hand-written CSS. No React, no Tailwind, no
animation libraries — the entire runtime is **~18 KB gzipped**.

---

## Quick start

```bash
npm install
npm run dev        # local dev server (http://127.0.0.1:5173)
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build
```

Deploy `dist/` to any static host (Netlify, Vercel, GitHub Pages, Cloudflare
Pages…). Build uses relative asset paths, so sub-path hosting works, but the
favicon/social-card paths assume a root domain.

---

## 🚀 Deploy (Netlify)

The repo ships `netlify.toml` and a GitHub Actions build check.

1. Push this repo to GitHub.
2. Netlify → **Import from GitHub** → select the repo. `netlify.toml` already
   sets build `npm run build`, publish `dist`, Node 20.
3. Netlify → **Site configuration → Environment variables** → add
   `VITE_CONTACT_ENDPOINT` (Formspree endpoint). Redeploy.
4. Netlify → **Domain management** → add `eranhelbitz.com` + `www`, then copy
   the shown A/CNAME records into your registrar. HTTPS is automatic.
5. Push to `main` → Netlify rebuilds.

`netlify.toml` sets `SITE_URL=https://eranhelbitz.com`; `vite.config.ts` uses it
(or Netlify's `URL` variable) to inject `canonical`, `og:url`, `og:image` and
`twitter:image` pointing at `/og.png`. Local builds emit no absolute URLs, so no
placeholder domain ever ships.

For other hosts: build `npm run build` and publish `dist/`; set `SITE_URL` to
the final origin during build. GitHub Pages project sub-paths need `base` and
the favicon adjusted.

---

## ✏️ Data map

All personal content lives in `src/data/`; components never hardcode it.

| File                     | Content (as sourced from the CV)                              |
| ------------------------ | ------------------------------------------------------------- |
| `src/data/profile.ts`    | Name, title, email, phone, location, languages, availability, social URLs + hero copy |
| `src/data/about.ts`      | About statement, biography, philosophy, focus areas, and the stat row (17 technologies · 3 programmes · 2 native languages · 2 roles) |
| `src/data/projects.ts`   | Three CV-grounded case studies (Manage Your Trip, Plant ERP Operations, IBM Mainframe Track) + three live builds (Atlas, Nexus, AI Hub) |
| `src/data/experience.ts` | Elbit Systems, BlueTech bootcamp, Manage Your Trip, SpeedTech, Iron Dome, Ben Zvi High School |
| `src/data/skills.ts`     | Every technology named in the CV, one honest line each — no proficiency levels |
| `src/data/content.ts`    | Process stages, nav items, terminal session                          |
| `src/data/sections.ts`   | Section headings and intro copy                                      |

### Projects & visuals

The CV documents no projects, screenshots or repository links, so each entry is
framed honestly as a case study of real work and training. The visuals are
generated wireframe mocks (`mock: 'dashboard' | 'commerce' | 'pipeline'`), marked
as illustrative. To add a real screenshot:

```ts
image: '/screens/your-app.webp',      // files in public/screens/
imageAlt: 'Your app dashboard showing live metrics',
```

`image` replaces the mock automatically. The modal reads **Context / What I did /
Highlights / Stack** — no invented problem statements or metrics.

`smallerProjects` holds the three **live builds** deployed on their own
subdomains — Atlas Logistics, Nexus Platform and AI Hub. Each card links straight
to the deployed app (and the data also carries the GitHub repo URL). Add entries
there for any further live deployments; the strip appears automatically once
non-empty and hides again if it is emptied.

### Contact form

Client-side validation with accessible success/error states. The form ships
Netlify Forms markup (`name="contact"`, `data-netlify="true"`, hidden
`form-name`, honeypot) and submits via a URL-encoded POST to `/`.

Before the first submission works, enable **automatic form detection** once:
**Netlify → Forms → Enable form detection**, then redeploy (or **Trigger
deploy**). Submissions then land in **Netlify → Forms → contact**.

To have Netlify email each submission to `eran.helbitz@gmail.com`, open
**Netlify → Forms → Submission notifications** and add that address as an email
notification (once per site). Netlify's free tier covers 100 submissions/month.

Optional override: set `VITE_CONTACT_ENDPOINT` at build time (Formspree, Basin,
a worker route — anything accepting POST JSON) and the form uses that JSON
endpoint instead. In local dev with no endpoint the form stays a demo and does
not post anywhere.

### Visual language

Colors, spacing, type scale, easing and radii are CSS custom properties in
`src/styles/tokens.css` — retint the site by editing `--accent` and friends.
Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (code).

---

## Architecture

```
src/
├── data/          # ALL content (typed — see data/types.ts)
├── components/    # One render function per section
├── lib/           # Interaction systems
│   ├── hero-canvas.ts   # Interactive node-field + 3D lattice (canvas 2D)
│   ├── interactions.ts  # Custom cursor, magnetic buttons, pointer spotlight
│   ├── counters.ts      # Scroll-triggered count-ups
│   ├── terminal.ts      # Typewriter terminal session
│   ├── icons.ts         # Inline SVG icon set
│   └── utils.ts         # Reveal-on-scroll observer, math, DOM helpers
└── styles/        # tokens → base → components → nav → sections → footer
```

## Engineering notes

- **Performance** — canvas renders only while the hero is visible *and* the tab
  is focused (`IntersectionObserver` + `visibilitychange`); DPR capped at 2;
  below-fold sections use `content-visibility: auto`; one shared rAF budget.
- **Accessibility** — axe-core clean (0 violations); semantic landmarks, skip
  link, focus-visible rings, native `<dialog>` for case studies (focus trap +
  Esc), labelled form with `aria-invalid` + live errors, `aria-current` nav,
  ≥4.5:1 contrast on small text.
- **Reduced motion** — `prefers-reduced-motion` kills all animation: hero paints
  one static frame, terminal shows instantly, reveals/counters resolve, the
  custom cursor disables.
- **Responsive** — mobile-first overlay menu with focus trap, simplified grids,
  touch-friendly targets, canvas density scaled to viewport area.

## QA tooling (included)

```bash
npm run build && npm run preview   # serve dist/ on :4173
node qa.mjs          # console/page errors, interactions, form, axe-core a11y
node geometry.mjs    # computed-layout audit at 6 viewports + perf contract
node content-check.mjs  # every CV fact renders; no placeholder identity
```

`qa.mjs` drives local Chrome (adjust `CHROME` path if needed) and asserts zero
console errors, loader dismissal, fonts, canvas paint, modal, form validation +
success, mobile menu, reduced-motion behavior, and runs an axe-core audit.
`geometry.mjs` checks overflow, responsive grids, and that the hero canvas
pauses off-screen. `.qa/pdf.mjs` extracts the CV text via `pdfjs-dist`.

The social card is generated by `scripts/make-og.py` (bundled Python + Pillow):
`python scripts/make-og.py` rewrites `public/og.png` at 1200×630.

## License

Your site, your rules — edit `src/data/` and it's yours.
