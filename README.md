# Aayush Raj — Interactive Portfolio

Personal portfolio and multi-page professional site for **Aayush Raj**, a full-stack and mobile developer based in Delhi, India.

**Live:** [aayush-raj-portfolio.vercel.app](https://aayush-raj-portfolio.vercel.app)  
**Résumé:** [Aayush-Raj-Resume.pdf](https://aayush-raj-portfolio.vercel.app/Aayush-Raj-Resume.pdf)

---

## What's Inside

- **Multi-page routing** using `react-router-dom@7.18.8` mapping cleanly across 9 specific indexable URLs:
  - `/` — Homepage featuring custom cursor spotlights, an interactive signal-grid canvas, custom AR monogram logo, ProofTicker, and visual project showcases.
  - `/work/cropcare-ai` — Comprehensive case study of an end-to-end AI plant care platform.
  - `/work/focushero` — Soloship time & habit tracker case study + interactive heatmap level simulator.
  - `/work/len-den` — In-depth ledger app case study + integrated offline UPI parsing demo.
  - `/notes` — Technical blog index displaying scannable markdown collection cards.
  - `/notes/why-len-den-parses-upi-receipts-with-regex` — Note on deterministic UPI receipt parsing.
  - `/notes/integer-paise-group-splits-and-the-remainder-problem` — Note on split group rounding problems.
  - `/notes/what-it-actually-takes-to-ship-a-signed-apk` — Note on building and signing production APK releases.
  - `/resume` — Fully rendered web version of the one-page resume designed to match the offline PDF, optimizing print styling to fit an A4 page exactly when saving or printing from the browser.
- **High Interaction ("Damn Kiya Banaya Hai" approved)**:
  - `SignalGrid`: An optimized HTML5 Canvas background painting digital signals that react and ripple under the mouse.
  - `CursorSpotlight`: High-performance spotlight masking that trails the user's focus on hover-enabled devices.
  - `TiltCard`: Hand-crafted 3D perspective rotation using CSS variables reacting to mouse position.
  - `CountUp`: Custom react counters scrolling smoothly into view.
- **Embedded Demos & Sandboxes**:
  - **Len-Den GPay/Paytm SMS UPI Parser**: Privacy-preserving deterministic receipt extraction. Paste receipts locally to parse amounts, sources, and references instantly.
  - **FocusHero Heatmap Level Simulator**: Visualizing calendar matrix transitions based on active time blocks per day.
- **Static Site Generation (SSG) & SEO Power**:
  - Dynamic route metadata injection during production builds (`scripts/postbuild-routes.mjs`) writes individual standalone HTML files (`/work/cropcare-ai.html`, `/notes.html`, etc.).
  - Serves direct, zero-JavaScript indexable content with exact `<Seo>` synchronizations, canonical tags, automated breadcrumbs, `ProfilePage`/`CollectionPage` Schema JSON-LD tags, and custom 1200x630px OG card PNGs for each case study/technical note!
- **Accessibility & Hardening**:
  - Fully accessible design with skip links, focus traps inside the modal mobile drawer, fully operable keyboard navigation, instant scrolling fallbacks for `prefers-reduced-motion: reduce`, and zero console logs, console errors, or failed requests.
  - Passes **Axe-Core WCAG AA / WCAG 2.1 & 2.2** standards with **0 violations** on both desktop and mobile viewports.

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| UI & SPA Engine | React 19, react-router-dom 7, lucide-react |
| Build Tooling | Vite 8, TypeScript 5, node-html-parser |
| Layout & Motion | High-performance vanilla CSS, custom transition loops, canvas painting, CSS 3D transforms |
| Automation & QA | Playwright 1.64, Axe-Core audits, chromium headless browser |
| Hosting & CDN | Vercel, server-configured headers in `vercel.json` |

---

## Local Development

```bash
npm install

# Start Vite live development server
npm run dev

# Create production build and run postbuild route generation
npm run build

# Preview production builds locally on port 4173 (using clean routes config)
npm run preview
```

---

## Automated QA and Test Suites

The app contains an exhaustive, multi-layered Playwright QA suite checking every corner of the interactivity, navigation, media queries, print modes, and accessibility standards:

### 1. Static Routes & SEO Metadata Verify
Checks all 9 dynamic paths for single meta occurrences, exact titles, description accuracy, canonical targets, breadcrumb schema JSON-LD payloads, and availability of corresponding OG PNG cards.
```bash
NODE_PATH=node_modules node /tmp/portfolio-shots/qa-static.cjs
```

### 2. Interactive Navigation & State Audits
Verifies smooth scroll offsets (96px desktop / 84px mobile), UPI receipt parser states, heatmap range controllers, mobile menu drawers with Escape actions and focus traps, slide animations, and browser back/forward SPA history.
```bash
NODE_PATH=node_modules node /tmp/portfolio-shots/qa-interactive.cjs
```

### 3. Axe-Core Accessibility Audits
Runs comprehensive page checks against WCAG 2.2 AAA / AA guidelines ensuring touch targets exceed 24px/44px, complementary land markers sit top-level, and colors offer AA-compliant contrast ratios.
```bash
NODE_PATH=node_modules node /tmp/portfolio-shots/qa-axe.cjs
```

### 4. Reduced-Motion & PDF Print Layouts
Emulates `prefers-reduced-motion` to confirm zero animations fire, Spotlight resets, canvas background turns static, and page transitions skip to completion immediately. Then mimics `@media print` layout behaviors to ensure resume PDFs render nicely into a clean, 1-page A4 format.
```bash
NODE_PATH=node_modules node /tmp/portfolio-shots/qa-motion-print.cjs
```

---

## Directory Structures

```text
.
├── scripts/
│   └── postbuild-routes.mjs     # Postbuild script generated clean URL static HTML files
├── src/
│   ├── App.tsx                  # Router layouts mapping subpages
│   ├── components/
│   │   ├── SignalGrid.tsx       # Live interactive signals background
│   │   ├── Header.tsx           # Scrollspy active navigations & mobile drawer
│   │   ├── Prose.tsx            # Case study & note renderer
│   │   ├── Seo.tsx              # React client metadata synchronizer
│   │   ├── UpiParserDemo.tsx    # GPay/Paytm SMS UPI Parser demo
│   │   └── TargetScaleDemo.tsx  # FocusHero Heatmap level simulator
│   ├── pages/
│   │   ├── Home.tsx             # Interactive, card-based portfolio homepage
│   │   ├── CaseStudy.tsx        # Structured product walk-through page
│   │   ├── Note.tsx             # Code-block & TOC equipped note page
│   │   └── Resume.tsx           # Web-renderable resume sheet + PDF exports
│   ├── styles.css               # Hand-optimized atomic stylesheets
│   └── data/
│       ├── projects.ts          # Structured case studies specifications
│       ├── notes.ts             # Rich markdown note contents
│       └── seo.json             # Single-source static SEO metadata configurations
└── vercel.json                  # Immutable asset caching and trailingSlash overrides
```

---

## Connect

- **GitHub:** [Aayush-Raj07](https://github.com/Aayush-Raj07)
- **LinkedIn:** [aayushraj08](https://www.linkedin.com/in/aayushraj08/)
- **Email:** [aayushraj070707@gmail.com](mailto:aayushraj070707@gmail.com)
