import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Copy,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Leaf,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  Wallet,
} from 'lucide-react';
import {
  CropCareVisual,
  FocusHeroVisual,
  GithubIcon,
  LenDenVisual,
  LinkedinIcon,
} from './components/ProjectVisuals';

const EMAIL = 'aayushraj070707@gmail.com';
const GITHUB_URL = 'https://github.com/Aayush-Raj07';
const LINKEDIN_URL = 'https://www.linkedin.com/in/aayushraj08/';
const RESUME_URL = '/Aayush-Raj-Resume.pdf';

const LIVE_PRODUCTS = [
  {
    name: 'CropCareAI',
    tag: 'Live',
    note: 'AI plant care platform',
    href: 'https://cropcare-ai-topaz.vercel.app/',
    className: 'crop',
    icon: <Leaf size={19} />,
  },
  {
    name: 'FocusHero',
    tag: 'Live + APK',
    note: 'Yearly time & habit tracker',
    href: 'https://focushero-omega.vercel.app/',
    className: 'focus',
    icon: <Timer size={19} />,
  },
  {
    name: 'Len-Den',
    tag: 'APK v1.2.0',
    note: 'Offline-first money ledger',
    href: 'https://github.com/Aayush-Raj07/Lenden/releases/latest/download/LenDen.apk',
    className: 'lenden',
    icon: <Wallet size={19} />,
  },
];

const STATS = [
  { value: '03', label: 'Shipped products', note: 'AI · web · Android' },
  { value: '103', label: 'Tests passing', note: 'Vitest + Jest' },
  { value: '02', label: 'Signed APKs', note: 'Capacitor + EAS' },
  { value: '07', label: 'Languages', note: 'in CropCareAI' },
];

const TICKER_ITEMS = [
  'Next.js 16',
  'React 19',
  'React Native',
  'TypeScript',
  'Gemini Vision',
  'PostgreSQL',
  'Drizzle ORM',
  'Expo SDK 58',
  'Capacitor 8',
  'SQLite',
  'Tailwind CSS',
  'Vercel',
  'GitHub Actions',
  'EAS Build',
];

type ProjectLink = {
  label: string;
  href: string;
  icon: 'external' | 'download' | 'github';
  primary?: boolean;
};

type Project = {
  id: string;
  index: string;
  meta: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  stack: string[];
  links: ProjectLink[];
  visual: ReactNode;
};

const PROJECTS: Project[] = [
  {
    id: 'cropcare',
    index: '01',
    meta: 'AI · FULL-STACK · 2026',
    title: 'CropCareAI',
    tagline: 'Plant disease diagnosis, from a single photo.',
    description:
      'An AI-powered crop care platform that turns a plant photo into a structured diagnosis, treatment plan and printable report — in English and six Indian languages.',
    bullets: [
      'Gemini Vision analysis across 50+ crop types, with a 0–100 health score, severity, spread risk and organic/chemical treatment plans.',
      'Location-aware advice using live OpenWeatherMap data; searchable PostgreSQL history (Neon + Drizzle ORM), printable reports and weekly Resend reminders on a cron-protected Vercel job.',
      'Seven-language interface (English + six Indian languages) with voice input and geolocation helpers; deployed on Vercel with GitHub Actions CI/CD.',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Gemini Vision',
      'PostgreSQL',
      'Drizzle ORM',
      'Resend',
      'Vercel',
    ],
    links: [
      {
        label: 'Visit live site',
        href: 'https://cropcare-ai-topaz.vercel.app/',
        icon: 'external',
        primary: true,
      },
      {
        label: 'Source',
        href: 'https://github.com/Aayush-Raj07/cropcare-ai',
        icon: 'github',
      },
    ],
    visual: <CropCareVisual />,
  },
  {
    id: 'focushero',
    index: '02',
    meta: 'PRODUCTIVITY · MOBILE · 2026',
    title: 'FocusHero',
    tagline: 'A year of focus, one square at a time.',
    description:
      'A calm, local-first time and habit tracker that turns daily consistency into a year-long heatmap — on the web and as a signed Android app.',
    bullets: [
      'Per-activity, Monday-first heatmaps scaled to each activity’s own daily target: 30 minutes of running and 3 hours of coding each fill their own squares.',
      'Timers, manual logging, target history, streaks, daily reviews, reminders, count tracking with an emoji picker, insights and JSON/CSV backup.',
      '54 Vitest tests across 6 suites; ships as a PWA, a live Vercel build and a signed Capacitor APK (v1.0.0, 4.2 MB).',
    ],
    stack: ['React 18', 'Vite', 'TypeScript', 'Capacitor 8', 'PWA', 'Vitest', 'Vercel'],
    links: [
      {
        label: 'Visit live site',
        href: 'https://focushero-omega.vercel.app/',
        icon: 'external',
        primary: true,
      },
      {
        label: 'Download APK',
        href: 'https://github.com/Aayush-Raj07/FocusHero/raw/master/FocusHero.apk',
        icon: 'download',
      },
      {
        label: 'Source',
        href: 'https://github.com/Aayush-Raj07/FocusHero',
        icon: 'github',
      },
    ],
    visual: <FocusHeroVisual />,
  },
  {
    id: 'lenden',
    index: '03',
    meta: 'FINTECH · ANDROID · 2026',
    title: 'Len-Den',
    tagline: 'Your money, your device. Nobody else’s business.',
    description:
      'An offline-first personal money ledger for loans, repayments and group expenses — with deterministic UPI receipt parsing and zero accounts, ads or cloud sync.',
    bullets: [
      'Integer-paise accounting for partial settlements, overpayments and equal group splits with stable remainder allocation.',
      'Paste or share UPI receipt text to extract amount, direction, counterparty, UPI ID, reference ID and date — with friend matching and duplicate warnings.',
      'On-device SQLite, CSV export, Zod-validated versioned JSON backup/restore, local erase and 49 Jest tests; shipped as a signed v1.2.0 APK via EAS Build.',
    ],
    stack: [
      'React Native',
      'Expo SDK 58',
      'TypeScript',
      'expo-sqlite',
      'Zod',
      'Jest',
      'EAS Build',
    ],
    links: [
      {
        label: 'Download APK',
        href: 'https://github.com/Aayush-Raj07/Lenden/releases/latest/download/LenDen.apk',
        icon: 'download',
        primary: true,
      },
      {
        label: 'Source',
        href: 'https://github.com/Aayush-Raj07/Lenden',
        icon: 'github',
      },
    ],
    visual: <LenDenVisual />,
  },
];

const STACK_GROUPS = [
  {
    title: 'Web',
    icon: <Layers size={17} />,
    items: ['React', 'Next.js 16', 'Vite', 'Tailwind CSS', 'TypeScript'],
  },
  {
    title: 'Mobile',
    icon: <Smartphone size={17} />,
    items: ['React Native', 'Expo SDK 58', 'Expo Router', 'Capacitor', 'EAS Build'],
  },
  {
    title: 'Backend & data',
    icon: <Database size={17} />,
    items: ['PostgreSQL', 'Neon', 'Drizzle ORM', 'SQLite', 'Zod', 'REST APIs'],
  },
  {
    title: 'AI & cloud',
    icon: <BrainCircuit size={17} />,
    items: ['Gemini Vision', 'OpenWeatherMap', 'Resend', 'Vercel', 'Vercel Cron', 'GitHub Actions'],
  },
];

function useRevealOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function LinkIcon({ icon }: { icon: ProjectLink['icon'] }) {
  if (icon === 'github') {
    return <GithubIcon size={15} />;
  }
  if (icon === 'download') {
    return <Download size={15} />;
  }
  return <ExternalLink size={14} />;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 24);
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="container nav-wrap">
        <a className="brand" href="#top" aria-label="Aayush Raj, back to top">
          <span className="brand-mark" aria-hidden="true">
            AR
          </span>
          <span className="brand-copy">
            <strong>Aayush Raj</strong>
            <small>Full-stack developer</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#stack">Toolkit</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-resume" href={RESUME_URL} download="Aayush-Raj-Resume.pdf">
          <Download size={15} aria-hidden="true" />
          <span>Résumé</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-glow hero-glow--one" />
        <div className="hero-glow hero-glow--two" />
        <div className="hero-noise" />
        <div className="hero-grid-lines" />
      </div>

      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-eyebrow reveal">
              <span className="status-dot" aria-hidden="true" />
              <span>Open to software engineering internships</span>
              <span className="eyebrow-divider" aria-hidden="true">
                /
              </span>
              <span className="hero-location">
                <MapPin size={12} aria-hidden="true" />
                Delhi, India
              </span>
            </p>

            <h1 className="hero-title reveal reveal-delay-1" id="hero-title">
              I build software
              <br />
              that actually <em>ships.</em>
            </h1>

            <p className="hero-sub reveal reveal-delay-2">
              I’m <strong>Aayush Raj</strong> — a full-stack developer and CSE (AI &amp; ML)
              student turning ideas into production web platforms and offline-first Android
              apps.
            </p>

            <div className="hero-actions reveal reveal-delay-3">
              <a className="btn btn-primary" href="#work">
                Explore my work
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href={RESUME_URL} download="Aayush-Raj-Resume.pdf">
                <Download size={16} aria-hidden="true" />
                Download résumé
              </a>
              <span className="hero-note">1-page PDF · ATS-friendly</span>
            </div>
          </div>

          <div className="hero-panel reveal reveal-delay-2" role="group" aria-label="Live products">
            <div className="panel-head">
              <span>Shipped &amp; live</span>
              <span className="panel-count">03</span>
            </div>

            <div className="live-rows">
              {LIVE_PRODUCTS.map((product) => (
                <a
                  className="live-row"
                  href={product.href}
                  key={product.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className={`live-icon live-icon--${product.className}`} aria-hidden="true">
                    {product.icon}
                  </span>
                  <span className="live-copy">
                    <strong>{product.name}</strong>
                    <small>{product.note}</small>
                  </span>
                  <span className={`live-tag live-tag--${product.className}`}>
                    {product.tag}
                  </span>
                  <ArrowUpRight className="live-arrow" size={17} aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="panel-foot">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Every link points to the real, working product.</span>
            </div>
          </div>
        </div>

        <dl className="stats-strip reveal reveal-delay-3">
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-value">{stat.value}</dd>
              <dd className="stat-note">{stat.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((item, index) => (
          <span className="ticker-item" key={`${item}-${index}`}>
            {item}
            <span className="ticker-star">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <article
      className={`project project--${project.id} ${flipped ? 'project--flip' : ''} reveal`}
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="project-copy">
        <p className="project-meta">
          <span className="project-index">{project.index}</span>
          <span className="project-rule" aria-hidden="true" />
          <span>{project.meta}</span>
        </p>

        <h3 className="project-title" id={`project-title-${project.id}`}>
          {project.title}
        </h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-desc">{project.description}</p>

        <ul className="project-points">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <ul className="project-stack" aria-label={`${project.title} tech stack`}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-links">
          {project.links.map((link) => (
            <a
              className={`project-link ${link.primary ? 'project-link--primary' : ''}`}
              href={link.href}
              key={link.label}
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon icon={link.icon} />
              {link.label}
              {link.icon === 'external' && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          ))}
        </div>
      </div>

      <div className="project-visual">{project.visual}</div>
    </article>
  );
}

function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">01 / Selected work</p>
          <h2 className="section-title" id="work-title">
            Three products, <em>zero demos.</em>
          </h2>
          <p className="section-lede">
            Every project below is live, installable, or both — designed, built and shipped
            end to end.
          </p>
        </header>

        <div className="projects">
          {PROJECTS.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy reveal">
          <p className="eyebrow">02 / About &amp; toolkit</p>
          <h2 className="section-title" id="about-title">
            Student by day.
            <br />
            <em>Shipper by default.</em>
          </h2>

          <p className="about-lead">
            I’m Aayush, a Computer Science (AI &amp; ML) student at Newton School of Technology,
            based in Delhi, India. I like software that feels finished: clear interfaces,
            sensible data models, tests around the tricky parts, and a link anyone can open.
          </p>
          <p className="about-body">
            Across web and Android, I’ve built with Next.js, React Native, PostgreSQL and
            Gemini — and shipped signed APKs through Capacitor and EAS. Right now I’m looking
            for an internship where I can own real features and learn from people who sweat
            the details.
          </p>

          <div className="edu-card">
            <span className="edu-icon" aria-hidden="true">
              <GraduationCap size={21} />
            </span>
            <div className="edu-copy">
              <span className="edu-label">Education</span>
              <strong>Newton School of Technology</strong>
              <span>B.Tech — Computer Science &amp; Engineering (AI &amp; ML)</span>
            </div>
          </div>

          <ol className="principles" aria-label="How I build">
            <li>
              <span className="principle-num">01</span>
              <div>
                <strong>Ship the whole thing.</strong>
                <p>UI, data, tests, CI/CD, deploy and APK — not just a demo.</p>
              </div>
            </li>
            <li>
              <span className="principle-num">02</span>
              <div>
                <strong>Make it work offline.</strong>
                <p>Local-first where privacy matters — SQLite, backups, no accounts.</p>
              </div>
            </li>
            <li>
              <span className="principle-num">03</span>
              <div>
                <strong>Keep the details honest.</strong>
                <p>Integer paise, deterministic parsers and tests around the edges.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="stack-panel reveal" id="stack" aria-label="Technical toolkit">
          <div className="stack-head">
            <span className="eyebrow">Toolkit</span>
            <span className="stack-head-note">What I build with</span>
          </div>

          <div className="lang-card">
            <span className="lang-label">Languages</span>
            <p>TypeScript · JavaScript · Python · C++ · SQL · HTML/CSS</p>
          </div>

          <div className="stack-grid">
            {STACK_GROUPS.map((group) => (
              <div className="stack-card" key={group.title}>
                <div className="stack-card-head">
                  <span className="stack-icon" aria-hidden="true">
                    {group.icon}
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <ul className="stack-tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="stack-foot">
            <span className="stack-foot-icon" aria-hidden="true">
              <Sparkles size={14} />
            </span>
            <p>
              Also fluent in Git/GitHub, REST APIs, accessibility basics and AI-assisted
              development workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const area = document.createElement('textarea');
        area.value = EMAIL;
        area.setAttribute('readonly', '');
        area.style.position = 'absolute';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy">
            <p className="eyebrow eyebrow--ink">03 / Contact</p>
            <h2 id="contact-title">
              Have a problem
              <br />
              worth building?
              <br />
              <em>Let’s ship it.</em>
            </h2>
            <p>
              I’m open to software engineering internships, freelance builds and interesting
              collaborations. The fastest way to reach me is email.
            </p>
          </div>

          <div className="contact-actions">
            <a className="btn btn-ink" href={`mailto:${EMAIL}`}>
              <Mail size={17} aria-hidden="true" />
              {EMAIL}
            </a>
            <button className="btn btn-outline-ink" type="button" onClick={copyEmail}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? 'Email copied' : 'Copy email'}
            </button>

            <div className="contact-socials" aria-label="Profiles">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GithubIcon size={16} />
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                <LinkedinIcon size={16} />
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={RESUME_URL} download="Aayush-Raj-Resume.pdf">
                <Download size={15} aria-hidden="true" />
                Résumé
              </a>
            </div>

            <p className="contact-meta">
              <span className="status-dot status-dot--ink" aria-hidden="true" />
              Based in Delhi, India · Open to internships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-wrap">
        <p>© 2026 Aayush Raj. Designed &amp; built from scratch with React, Vite &amp; TypeScript.</p>
        <a href="#top">
          Back to top
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
