import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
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
  MousePointer2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  Wallet,
} from 'lucide-react';
import { CountUp } from '../components/CountUp';
import {
  CropCareVisual,
  FocusHeroVisual,
  GithubIcon,
  LenDenVisual,
  LinkedinIcon,
} from '../components/ProjectVisuals';
import { Seo } from '../components/Seo';
import { SignalGrid } from '../components/SignalGrid';
import { TargetScaleDemo } from '../components/TargetScaleDemo';
import { TiltCard } from '../components/TiltCard';
import { UpiParserDemo } from '../components/UpiParserDemo';
import { getNote, noteReadingMinutes, type Note } from '../data/notes';
import { CASE_STUDIES, type CaseStudy as CaseStudyData } from '../data/projects';
import {
  EMAIL,
  GITHUB_URL,
  HERO_PRODUCTS,
  HOME_NOTES_ORDER,
  LINKEDIN_URL,
  NOW_ITEMS,
  PROOF_POINTS,
  RESUME_PDF_URL,
  STACK_GROUPS,
  STATS,
} from '../data/site';

const STUDY_VISUALS: Record<CaseStudyData['visual'], ReactNode> = {
  cropcare: <CropCareVisual />,
  focushero: <FocusHeroVisual />,
  lenden: <LenDenVisual />,
};

const PRODUCT_ICONS: Record<(typeof HERO_PRODUCTS)[number]['className'], ReactNode> = {
  crop: <Leaf size={19} aria-hidden="true" />,
  focus: <Timer size={19} aria-hidden="true" />,
  lenden: <Wallet size={19} aria-hidden="true" />,
};

const STACK_ICONS: Record<string, ReactNode> = {
  Web: <Layers size={17} aria-hidden="true" />,
  Mobile: <Smartphone size={17} aria-hidden="true" />,
  'Backend & data': <Database size={17} aria-hidden="true" />,
  'AI & cloud': <BrainCircuit size={17} aria-hidden="true" />,
};

export function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <ProofTicker />
      <NowStrip />
      <Work />
      <Lab />
      <NotesTeaser />
      <About />
      <Contact />
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-glow hero-glow--one" />
        <div className="hero-glow hero-glow--two" />
        <SignalGrid />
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
              <Link className="btn btn-primary" to="/#work">
                Explore my work
                <ArrowDown size={16} aria-hidden="true" />
              </Link>
              <a className="btn btn-ghost" href={RESUME_PDF_URL} download="Aayush-Raj-Resume.pdf">
                <Download size={16} aria-hidden="true" />
                Download résumé
              </a>
              <span className="hero-note">
                1-page PDF · ATS-friendly · <Link to="/resume">view online</Link>
              </span>
              <span className="hero-hint" aria-hidden="true">
                <MousePointer2 size={12} />
                Move your cursor — the grid reacts. Click it.
              </span>
            </div>
          </div>

          <div className="hero-panel-wrap reveal reveal-delay-2">
            <TiltCard className="hero-panel" maxTilt={2.2}>
              <div className="panel-head">
                <span>Shipped &amp; live</span>
                <span className="panel-count">03</span>
              </div>

              <div className="live-rows">
                {HERO_PRODUCTS.map((product) => (
                  <a
                    className="live-row"
                    href={product.href}
                    key={product.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span
                      className={`live-icon live-icon--${product.className}`}
                      aria-hidden="true"
                    >
                      {PRODUCT_ICONS[product.className]}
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
            </TiltCard>
          </div>
        </div>

        <dl className="stats-strip reveal reveal-delay-3" aria-label="Portfolio in numbers">
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-value">
                <CountUp value={stat.value} pad={stat.pad} />
                {stat.suffix}
              </dd>
              <dd className="stat-note">{stat.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ProofTicker() {
  const items = [...PROOF_POINTS, ...PROOF_POINTS];
  const stackItems = STACK_GROUPS.flatMap((group) => group.items);
  return (
    <>
      <div className="ticker proof-ticker" aria-hidden="true">
        <div className="ticker-track">
          {items.map((item, index) => (
            <span className="ticker-item" key={`${item}-${index}`}>
              {item}
              <span className="ticker-star">✳</span>
            </span>
          ))}
        </div>
      </div>
      <div className="ticker stack-ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...stackItems, ...stackItems].map((item, index) => (
            <span
              className={`stack-marquee-item stack-marquee-item--${index % 4}`}
              key={`${item}-${index}`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function NowStrip() {
  return (
    <section className="now-section" aria-label="Right now">
      <div className="container">
        <div className="now-strip reveal">
          <div className="now-head">
            <span className="status-dot" aria-hidden="true" />
            <span>Now</span>
          </div>
          {NOW_ITEMS.map((item) => (
            <div className="now-item" key={item.label}>
              <span className="now-label">{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ study, flipped }: { study: CaseStudyData; flipped: boolean }) {
  const productLink = study.links.find((link) => link.kind === 'live' || link.kind === 'apk');
  const sourceLink = study.links.find((link) => link.kind === 'source');

  return (
    <article
      className={`project project--${study.visual} ${flipped ? 'project--flip' : ''} reveal`}
      aria-labelledby={`project-title-${study.slug}`}
    >
      <div className="project-copy">
        <p className="project-meta">
          <span className="project-index">{study.index}</span>
          <span className="project-rule" aria-hidden="true" />
          <span>{study.meta}</span>
          <span className="project-role">· {study.role}</span>
        </p>

        <h3 className="project-title" id={`project-title-${study.slug}`}>
          {study.title}
        </h3>
        <p className="project-tagline">{study.tagline}</p>
        <p className="project-desc">{study.cardSummary}</p>

        <dl className="card-facts">
          {study.cardFacts.map((fact) => (
            <div className="card-fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="project-stack" aria-label={`${study.title} tech stack`}>
          {study.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-links">
          <Link className="project-link project-link--primary" to={`/work/${study.slug}`}>
            Read case study
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {productLink && (
            <a
              className="project-link"
              href={productLink.href}
              target="_blank"
              rel="noreferrer"
            >
              {productLink.kind === 'apk' ? (
                <Download size={15} aria-hidden="true" />
              ) : (
                <ExternalLink size={14} aria-hidden="true" />
              )}
              {productLink.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {sourceLink && (
            <a className="project-link" href={sourceLink.href} target="_blank" rel="noreferrer">
              <GithubIcon size={15} />
              Source
            </a>
          )}
        </div>
      </div>

      <div className="project-visual">
        <TiltCard className="tilt--visual" maxTilt={2.4}>
          {STUDY_VISUALS[study.visual]}
        </TiltCard>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section
      className="section work"
      id="work"
      tabIndex={-1}
      aria-labelledby="work-title"
      data-scrub
    >
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">01 / Selected work</p>
          <h2 className="section-title" id="work-title">
            Three products, <em>zero demos.</em>
          </h2>
          <p className="section-lede">
            Every project below is live, installable, or both — designed, built and shipped end
            to end. The short version is here; the full story lives in each case study.
          </p>
        </header>

        <div className="projects">
          {CASE_STUDIES.map((study, index) => (
            <ProjectCard key={study.slug} study={study} flipped={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Lab() {
  return (
    <section
      className="section lab"
      id="lab"
      tabIndex={-1}
      aria-labelledby="lab-title"
      data-scrub
    >
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">02 / Playground</p>
          <h2 className="section-title" id="lab-title">
            Don’t take my word for it. <em>Try the logic.</em>
          </h2>
          <p className="section-lede">
            Two of the trickiest parts of my apps, running right here in your browser. Both are
            ports of the logic that ships in the products — no network calls, no tracking,
            nothing stored.
          </p>
        </header>

        <div className="lab-grid">
          <article className="lab-card reveal" aria-labelledby="lab-upi-title">
            <header className="lab-head">
              <p className="lab-tag">
                Len-Den · <code>src/lib/upi.ts</code>
              </p>
              <h3 id="lab-upi-title">UPI receipt parser</h3>
              <p>
                Paste an Indian UPI receipt. Deterministic regexes pull out the amount,
                direction, counterparty, reference and date — and flag whatever they can’t
                read reliably.
              </p>
            </header>
            <UpiParserDemo />
            <footer className="lab-foot">
              <Link to="/work/len-den">
                Len-Den case study <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/notes/why-len-den-parses-upi-receipts-with-regex">
                Why regex, not OCR <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </footer>
          </article>

          <article className="lab-card reveal" aria-labelledby="lab-target-title">
            <header className="lab-head">
              <p className="lab-tag">
                FocusHero · <code>src/lib/heatmap.ts</code>
              </p>
              <h3 id="lab-target-title">Heatmap intensity</h3>
              <p>
                FocusHero scores every day against each activity’s own target. Move the sliders
                and watch the 25 / 50 / 75 thresholds turn into levels 1–4.
              </p>
            </header>
            <TargetScaleDemo />
            <footer className="lab-foot">
              <Link to="/work/focushero">
                FocusHero case study <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}

function NotesTeaser() {
  const notes = HOME_NOTES_ORDER.map((slug) => getNote(slug)).filter(
    (note): note is Note => Boolean(note),
  );

  return (
    <section
      className="section notes-teaser"
      aria-labelledby="notes-teaser-title"
      data-scrub
    >
      <div className="container">
        <div className="section-head section-head--split reveal">
          <div>
            <p className="eyebrow">03 / Notes</p>
            <h2 className="section-title" id="notes-teaser-title">
              Notes from <em>the build.</em>
            </h2>
            <p className="section-lede">
              Short, technical write-ups pulled from real decisions in the code — not think
              pieces.
            </p>
          </div>
          <Link className="text-link" to="/notes">
            All notes <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="notes-grid reveal">
          {notes.map((note) => (
            <TiltCard
              key={note.slug}
              maxTilt={2}
              className={`note-card-wrap note-card--${note.accent}`}
            >
              <Link className="note-card" to={`/notes/${note.slug}`}>
                <div className="note-top">
                  <span className="note-index">{note.index}</span>
                  <span className="note-topic">{note.topic}</span>
                </div>
                <h3>{note.title}</h3>
                <p>{note.summary}</p>
                <span className="note-foot">
                  <span>{noteReadingMinutes(note)} min read</span>
                  <span className="note-more">
                    Read note <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      className="section about"
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      data-scrub
    >
      <div className="container about-grid">
        <div className="about-copy reveal">
          <p className="eyebrow">04 / About &amp; toolkit</p>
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
            for an internship where I can own real features and learn from people who sweat the
            details.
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

        <div className="stack-panel reveal" id="stack" role="region" aria-label="Technical toolkit">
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
                    {STACK_ICONS[group.title]}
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
    <section className="section contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy">
            <p className="eyebrow eyebrow--ink">05 / Contact</p>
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
              {copied ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              {copied ? 'Email copied' : 'Copy email'}
            </button>

            <div className="contact-socials" role="group" aria-label="Profiles">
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
              <a href={RESUME_PDF_URL} download="Aayush-Raj-Resume.pdf">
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
