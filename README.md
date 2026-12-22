# Aayush Raj — Portfolio

Personal portfolio and one-page résumé for **Aayush Raj**, a full-stack and mobile developer based in Delhi, India.

**Live:** [aayush-raj-portfolio.vercel.app](https://aayush-raj-portfolio.vercel.app)  
**Résumé:** [Aayush-Raj-Resume.pdf](https://aayush-raj-portfolio.vercel.app/Aayush-Raj-Resume.pdf)

## What's inside

- Dark, editorial single-page portfolio built with **React 19, Vite 8 and TypeScript**
- Three shipped products with live, APK and source links:
  - [CropCareAI](https://cropcare-ai-topaz.vercel.app) — AI plant care platform (Next.js, Gemini Vision, PostgreSQL)
  - [FocusHero](https://focushero-omega.vercel.app) — local-first time & habit tracker (PWA + signed Android APK)
  - [Len-Den](https://github.com/Aayush-Raj07/Lenden/releases/latest/download/LenDen.apk) — offline-first money ledger (React Native / Expo, signed APK v1.2.0)
- Verified stats only: 3 shipped products, 103 tests passing (54 Vitest + 49 Jest), 2 signed APKs, 7 languages in CropCareAI
- One-page ATS-friendly résumé, generated from [`resume/resume.html`](resume/resume.html) and served at `/Aayush-Raj-Resume.pdf`
- Self-hosted Instrument Serif, Manrope and JetBrains Mono via Fontsource — no external font or analytics requests
- Responsive layouts from 320px up, keyboard-accessible focus states, skip link, reduced-motion support and semantic landmarks
- Custom 1200×630 Open Graph card (`public/og-image.png`)

All project claims in the copy and résumé are based on the actual repositories. Phone number, CGPA and education dates are intentionally omitted.

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 19, TypeScript, lucide-react |
| Build | Vite 8, `@vitejs/plugin-react` |
| Styling | Hand-written CSS with custom properties, no UI framework |
| Assets | WebP screenshots, inline SVG icons, Playwright-rendered résumé PDF and OG image |
| Deploy | Vercel (static build in `dist/`) |

## Local development

Requires Node.js 20+.

```bash
npm install
npm run dev       # start Vite dev server
npm run build     # typecheck + production build
npm run preview   # serve the production build locally
npm run typecheck # tsc --noEmit
```

## Project structure

```text
.
├── index.html                  # document head, SEO + Open Graph metadata
├── public/
│   ├── Aayush-Raj-Resume.pdf   # downloadable one-page résumé
│   ├── apple-touch-icon.png
│   ├── favicon.svg
│   ├── og-image.png
│   └── projects/               # optimized WebP product screenshots + Len-Den logo
├── resume/
│   ├── resume.html             # résumé source markup
│   └── resume.css              # A4 print styles
└── src/
    ├── App.tsx                 # page sections, content and interactions
    ├── components/
    │   └── ProjectVisuals.tsx  # product visuals: browser, phone and Len-Den mockup
    ├── main.tsx                # entry point + local font imports
    ├── styles.css              # CSS entry (imports partials)
    └── styles/
        ├── base.css            # tokens, reset, header, buttons, reveal animations
        ├── hero.css            # hero, live-products panel, stats, ticker
        ├── work.css            # project case studies
        ├── visuals.css         # product stages and Len-Den illustrative preview
        ├── sections.css        # about, toolkit, contact, footer
        └── responsive.css      # breakpoints from 1319px down to 320px
```

## Product visuals

- **CropCareAI** and **FocusHero** use real screenshots of their live deployments in `public/projects/`.
- **Len-Den** uses an illustrative HTML/CSS phone mockup built around the real app logo and real feature set. The balance, friends and amounts shown are sample data for the illustration, not real user records. The mockup is labelled as illustrative for assistive technology.
- No fake testimonial, user count, ranking or accuracy claim is used anywhere on the site or résumé.

## Résumé PDF

The résumé is a self-contained HTML/CSS document sized to A4. To regenerate the PDF after editing `resume/resume.html`:

```js
// render-resume.cjs (run with Playwright available)
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
  await page.goto('file://' + process.cwd() + '/resume/resume.html', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: 'public/Aayush-Raj-Resume.pdf',
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
})();
```

## Deployment

The site is deployed on Vercel at **https://aayush-raj-portfolio.vercel.app** with `aayush-raj-portfolio.vercel.app` attached to the project. Any push to the production branch can be deployed with:

```bash
vercel --prod
```

No environment variables, server functions or external services are required at runtime.

## Connect

- GitHub — [Aayush-Raj07](https://github.com/Aayush-Raj07)
- LinkedIn — [aayushraj08](https://www.linkedin.com/in/aayushraj08/)
- Email — [aayushraj070707@gmail.com](mailto:aayushraj070707@gmail.com)
