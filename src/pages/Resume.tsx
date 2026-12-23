import { Link } from 'react-router-dom';
import { Download, Printer } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LIVE_LINKS,
  RESUME_PDF_URL,
} from '../data/site';

const SKILLS: { label: string; value: string }[] = [
  { label: 'Languages', value: 'TypeScript, JavaScript, Python, C++, SQL, HTML/CSS' },
  { label: 'Web', value: 'React, Next.js 16 (App Router), Vite, Tailwind CSS' },
  {
    label: 'Mobile',
    value: 'React Native, Expo SDK 58, Expo Router, Capacitor, EAS Build (Android APK)',
  },
  {
    label: 'Backend & Data',
    value: 'Node.js, PostgreSQL (Neon), Drizzle ORM, SQLite, Zod, REST APIs',
  },
  {
    label: 'AI & Cloud',
    value:
      'Gemini Vision, OpenWeatherMap API, Resend, Vercel, Vercel Cron, GitHub Actions, Git/GitHub',
  },
];

const PROJECTS = [
  {
    name: 'CropCareAI',
    type: 'AI Plant Care Platform',
    links: [
      { label: 'cropcare-ai-topaz.vercel.app ↗', href: LIVE_LINKS.cropcare },
      { label: 'GitHub ↗', href: LIVE_LINKS.cropcareRepo },
    ],
    stack:
      'Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Gemini Vision · PostgreSQL (Neon) · Drizzle ORM · Resend · Vercel',
    bullets: [
      'Built an AI-powered plant care platform end to end that converts a crop photo into a diagnosis, 0–100 health score and organic/chemical treatment plan across 50+ crop types.',
      'Integrated Gemini Vision with live weather from OpenWeatherMap for location-aware advice; added searchable PostgreSQL history, printable reports and weekly Resend email reminders on a cron-protected Vercel job.',
      'Shipped a responsive seven-language interface (English + six Indian languages) with voice input and geolocation helpers; deployed on Vercel with GitHub Actions CI/CD.',
    ],
  },
  {
    name: 'FocusHero',
    type: 'Local-First Time & Habit Tracker',
    links: [
      { label: 'focushero-omega.vercel.app ↗', href: LIVE_LINKS.focushero },
      { label: 'APK ↓', href: LIVE_LINKS.focusheroApk },
      { label: 'GitHub ↗', href: LIVE_LINKS.focusheroRepo },
    ],
    stack: 'React 18 · Vite · TypeScript · Capacitor 8 · PWA · Vitest · Vercel',
    bullets: [
      'Built a local-first yearly time and habit tracker end to end as a web/PWA and Android app; shipped a live Vercel demo and signed Capacitor release APK (v1.0.0).',
      "Designed per-activity Monday-first heatmaps normalized to each activity's daily target, with timers, manual logging, target history, streaks, daily reviews, reminders, count tracking, emoji picker, insights and JSON/CSV backup.",
      'Wrote 54 Vitest tests across 6 suites covering heatmap scaling, stats, dates, backup, timers and store logic; kept TypeScript typecheck and Vite production build green.',
    ],
  },
  {
    name: 'Len-Den',
    type: 'Offline-First Personal Money Ledger',
    links: [
      { label: 'LenDen.apk ↓', href: LIVE_LINKS.lendenApk },
      { label: 'GitHub ↗', href: LIVE_LINKS.lendenRepo },
    ],
    stack: 'React Native · Expo SDK 58 · TypeScript · expo-sqlite · Zod · Jest · EAS Build',
    bullets: [
      'Built an offline-first personal money ledger end to end for loans, repayments and group expenses; shipped a signed v1.2.0 APK through EAS Build and GitHub Releases.',
      'Engineered integer-paise accounting with partial settlements, overpayment handling and equal-split remainder allocation; verified with 49 Jest tests across accounting, database and parsing logic.',
      'Built a deterministic UPI receipt text parser (amount, direction, counterparty, UPI ID, reference ID, date) with friend matching and duplicate warnings, plus CSV export, Zod-validated versioned JSON backup/restore and local erase.',
    ],
  },
];

export function Resume() {
  return (
    <article className="resume-page">
      <Seo path="/resume" />

      <header className="resume-page-head">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-current="page">Résumé</li>
            </ol>
          </nav>

          <div className="resume-head-row">
            <div>
              <p className="eyebrow">Résumé</p>
              <h1 className="page-title">
                Résumé, <em>one page.</em>
              </h1>
              <p className="page-lede">
                The same content as the PDF, readable on the web. Prefer the file? Download it or
                print this page.
              </p>
            </div>

            <div className="resume-actions no-print">
              <a
                className="btn btn-primary"
                href={RESUME_PDF_URL}
                download="Aayush-Raj-Resume.pdf"
              >
                <Download size={16} aria-hidden="true" />
                Download PDF
              </a>
              <button className="btn btn-ghost" type="button" onClick={() => window.print()}>
                <Printer size={16} aria-hidden="true" />
                Print this page
              </button>
              <span className="resume-actions-note">1 page · A4 · ATS-friendly PDF</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container resume-sheet-wrap">
        <div className="resume-sheet" id="resume-sheet">
          <header className="rs-head">
            <div className="identity">
              <h2 className="rs-name">Aayush Raj</h2>
              <p className="rs-role">Full-Stack &amp; Mobile Developer</p>
            </div>
            <ul className="rs-contact" aria-label="Contact">
              <li>Delhi, India</li>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  github.com/Aayush-Raj07
                </a>
              </li>
              <li>
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  linkedin.com/in/aayushraj08
                </a>
              </li>
            </ul>
          </header>

          <section className="rs-section" aria-labelledby="rs-summary">
            <h3 id="rs-summary">Summary</h3>
            <p className="rs-summary">
              Full-stack developer and Computer Science (AI &amp; ML) undergraduate who ships
              complete products end to end — UI, APIs, databases, tests, CI/CD and signed Android
              releases. Built three shipped applications spanning AI-powered web platforms,
              local-first PWAs and offline-first Android apps. Open to software engineering
              internships.
            </p>
          </section>

          <section className="rs-section" aria-labelledby="rs-education">
            <h3 id="rs-education">Education</h3>
            <p className="rs-edu">
              <strong>Newton School of Technology</strong> — B.Tech, Computer Science &amp;
              Engineering (AI &amp; ML)
            </p>
          </section>

          <section className="rs-section" aria-labelledby="rs-skills">
            <h3 id="rs-skills">Technical Skills</h3>
            <dl className="rs-skills">
              {SKILLS.map((skill) => (
                <div key={skill.label}>
                  <dt>{skill.label}</dt>
                  <dd>{skill.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rs-section" aria-labelledby="rs-projects">
            <h3 id="rs-projects">Selected Projects</h3>

            {PROJECTS.map((project) => (
              <article className="rs-project" key={project.name}>
                <div className="rs-project-head">
                  <h4>
                    {project.name} <span className="rs-project-type">· {project.type}</span>
                  </h4>
                  <p className="rs-project-links">
                    {project.links.map((link, index) => (
                      <span key={link.label}>
                        {index > 0 && <span className="rs-dot">·</span>}
                        <a href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
                <p className="rs-stack">{project.stack}</p>
                <ul>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <p className="rs-footnote">
            Portfolio:{' '}
            <Link to="/" className="rs-portfolio-link">
              aayush-raj-portfolio.vercel.app
            </Link>{' '}
            · All projects designed, built and shipped independently.
          </p>
        </div>

        <p className="resume-below no-print">
          Prefer the long version? Read the{' '}
          <Link to="/work/cropcare-ai">CropCareAI</Link>,{' '}
          <Link to="/work/focushero">FocusHero</Link> and{' '}
          <Link to="/work/len-den">Len-Den</Link> case studies, or the{' '}
          <Link to="/notes">technical notes</Link> behind them.
        </p>
      </div>
    </article>
  );
}
