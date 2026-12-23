import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
} from 'lucide-react';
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
  HOME_NOTES_ORDER,
  LINKEDIN_URL,
  RESUME_PDF_URL,
  STACK_GROUPS,
} from '../data/site';

const STUDY_VISUALS: Record<CaseStudyData['visual'], ReactNode> = {
  cropcare: <CropCareVisual />,
  focushero: <FocusHeroVisual />,
  lenden: <LenDenVisual />,
};

export function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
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
        <SignalGrid />
      </div>

      <div className="container hero-inner">
        <div className="hero-meta hero-anim">
          <span>Portfolio — 2026</span>
          <span>Delhi, India · 28.61°N, 77.20°E</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow hero-anim">
              <span className="status-dot" aria-hidden="true" />
              Open to software engineering internships
            </p>

            <h1 className="hero-title hero-anim" id="hero-title">
              I build software
              <br />
              that holds up
              <br />
              <em>outside the demo.</em>
            </h1>

            <p className="hero-sub hero-anim">
              I’m <strong>Aayush Raj</strong> — a full-stack developer and CSE (AI &amp; ML)
              student in Delhi. I design and build web platforms and Android apps end to end,
              then ship them.
            </p>

            <div className="hero-actions hero-anim">
              <Link className="btn btn-primary" to="/#work">
                Explore selected work
                <ArrowDown size={16} aria-hidden="true" />
              </Link>
              <Link className="btn btn-quiet" to="/resume">
                Résumé
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-panel-wrap hero-anim">
            <div className="hero-panel-note" aria-hidden="true">
              <span>Featured build</span>
              <span>01 / 03</span>
            </div>
            <TiltCard className="hero-panel" maxTilt={1.8}>
              <CropCareVisual />
            </TiltCard>
          </div>
        </div>

        <nav className="hero-index" aria-label="Selected projects">
          {CASE_STUDIES.map((study) => (
            <Link
              className="hero-index-item hero-anim"
              to={`/work/${study.slug}`}
              key={study.slug}
            >
              <span className="hero-index-top">
                <span className="hero-index-num">{study.index}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
              <span className="hero-index-title">{study.title}</span>
              <span className="hero-index-meta">{study.meta}</span>
            </Link>
          ))}
        </nav>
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
          <span className="project-meta-line" aria-hidden="true" />
          <span>{study.meta}</span>
        </p>

        <h3 className="project-title" id={`project-title-${study.slug}`}>
          {study.title}
        </h3>
        <p className="project-tagline">{study.tagline}</p>
        <p className="project-desc">{study.cardSummary}</p>

        <div className="project-brief">
          <div className="project-brief-row">
            <span className="brief-label">Problem</span>
            <p>{study.cardProblem}</p>
          </div>
          <div className="project-brief-row">
            <span className="brief-label">Built</span>
            <p>{study.cardBuilt}</p>
          </div>
        </div>

        <dl className="card-facts" aria-label={`${study.title} at a glance`}>
          {study.cardFacts.map((fact) => (
            <div className="card-fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="project-stack">
          <span>Stack</span>
          {study.stack.join(' · ')}
        </p>

        <div className="project-links">
          <Link className="project-link project-link--primary" to={`/work/${study.slug}`}>
            Read case study
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {productLink && (
            <a className="project-link" href={productLink.href} target="_blank" rel="noreferrer">
              {productLink.kind === 'apk' ? (
                <Download size={14} aria-hidden="true" />
              ) : (
                <ExternalLink size={14} aria-hidden="true" />
              )}
              {productLink.kind === 'live' ? 'Visit live site' : 'Download APK'}
              <ArrowUpRight size={13} aria-hidden="true" />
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
        <TiltCard className="project-plate" maxTilt={1.5}>
          {STUDY_VISUALS[study.visual]}
        </TiltCard>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section className="section work" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">01 — Selected work</p>
          <h2 className="section-title" id="work-title">
            Three products, <em>built to be used.</em>
          </h2>
          <p className="section-lede">
            Not concepts or demos. Every project below is live, installable, or both — designed,
            engineered, tested and shipped end to end.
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
    <section className="section lab" id="lab" tabIndex={-1} aria-labelledby="lab-title">
      <div className="container">
        <header className="section-head section-head--split reveal">
          <div>
            <p className="eyebrow">02 — Playground</p>
            <h2 className="section-title" id="lab-title">
              Don’t take my word for it. <em>Try the logic.</em>
            </h2>
          </div>
          <p className="section-lede">
            Two of the trickiest pieces of my apps, ported to run right here in your browser.
            No network calls, no tracking, nothing stored.
          </p>
        </header>

        <div className="lab-list">
          <article className="lab-card reveal" aria-labelledby="lab-upi-title">
            <header className="lab-head">
              <p className="lab-tag">
                Len-Den · <code>src/lib/upi.ts</code>
              </p>
              <h3 id="lab-upi-title">UPI receipt parser</h3>
              <p>
                Paste an Indian UPI receipt. Deterministic regexes pull out the amount,
                direction, counterparty, reference and date — and flag whatever they can’t read
                reliably.
              </p>
            </header>
            <div className="lab-demo">
              <UpiParserDemo />
            </div>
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
            <div className="lab-demo">
              <TargetScaleDemo />
            </div>
            <footer className="lab-foot">
              <Link to="/work/focushero">
                FocusHero case study <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/notes/what-it-actually-takes-to-ship-a-signed-apk">
                Shipping a signed APK <ArrowRight size={14} aria-hidden="true" />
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
    <section className="section notes-teaser" aria-labelledby="notes-teaser-title">
      <div className="container">
        <header className="section-head section-head--split reveal">
          <div>
            <p className="eyebrow">03 — Notes</p>
            <h2 className="section-title" id="notes-teaser-title">
              Notes from <em>the build.</em>
            </h2>
          </div>
          <div className="section-head-aside">
            <p className="section-lede">
              Short, technical write-ups pulled from real decisions in the code — not think
              pieces.
            </p>
            <Link className="text-link" to="/notes">
              All notes <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <ol className="note-list reveal">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link className="note-row" to={`/notes/${note.slug}`}>
                <span className="note-row-index">{note.index}</span>
                <span className="note-row-main">
                  <span className="note-row-topic">{note.topic}</span>
                  <span className="note-row-title">{note.title}</span>
                  <span className="note-row-summary">{note.summary}</span>
                </span>
                <span className="note-row-meta">
                  {noteReadingMinutes(note)} min read
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">04 — About</p>
          <h2 className="section-title" id="about-title">
            Student by day. <em>Shipper by default.</em>
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-copy reveal">
            <p className="about-lead">
              I’m Aayush — a Computer Science (AI &amp; ML) student at Newton School of
              Technology in Delhi. I like software that feels finished: clear interfaces,
              sensible data models, tests around the tricky parts, and a link anyone can open.
            </p>
            <p className="about-body">
              Across web and Android, I’ve built with Next.js, React Native, PostgreSQL and
              Gemini, and shipped signed APKs through Capacitor and EAS Build. I care about the
              unglamorous parts — error states, print styles, migrations, backups — because
              that’s where products earn trust.
            </p>

            <div className="about-now">
              <span className="mini-label">Currently</span>
              <p>
                Going deeper into backend architecture and applied AI — and looking for an
                internship where I can own real features and learn from people who sweat the
                details.
              </p>
            </div>

            <dl className="about-edu">
              <div>
                <dt className="mini-label">Education</dt>
                <dd>
                  <strong>Newton School of Technology</strong>
                  <span>B.Tech — Computer Science &amp; Engineering (AI &amp; ML)</span>
                </dd>
              </div>
              <div>
                <dt className="mini-label">Location</dt>
                <dd>
                  <strong>Delhi, India</strong>
                  <span>Open to remote and on-site internships</span>
                </dd>
              </div>
            </dl>

            <Link className="text-link" to="/resume">
              View résumé <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="about-side reveal">
            <div className="side-block">
              <h3 className="side-title">How I work</h3>
              <ol className="principles">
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

            <div className="side-block">
              <h3 className="side-title">Toolkit</h3>
              <dl className="toolkit">
                {STACK_GROUPS.map((group) => (
                  <div className="toolkit-row" key={group.title}>
                    <dt>{group.title}</dt>
                    <dd>{group.items.join(' · ')}</dd>
                  </div>
                ))}
                <div className="toolkit-row">
                  <dt>Languages</dt>
                  <dd>TypeScript · JavaScript · Python · C++ · SQL · HTML/CSS</dd>
                </div>
                <div className="toolkit-row">
                  <dt>Also</dt>
                  <dd>
                    Git/GitHub · REST APIs · accessibility basics · AI-assisted workflows
                  </dd>
                </div>
              </dl>
            </div>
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
    <section
      className="section contact"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy">
            <p className="eyebrow eyebrow--paper">05 — Contact</p>
            <h2 id="contact-title">
              Have a problem worth building? <em>Let’s ship it.</em>
            </h2>
            <p>
              I’m open to software engineering internships, freelance builds and interesting
              collaborations. Email is the fastest way to reach me.
            </p>
          </div>

          <div className="contact-actions">
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{EMAIL}</span>
            </a>

            <div className="contact-buttons">
              <button className="btn btn-ink" type="button" onClick={copyEmail}>
                {copied ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <a
                className="btn btn-outline-ink"
                href={RESUME_PDF_URL}
                download="Aayush-Raj-Resume.pdf"
              >
                <Download size={16} aria-hidden="true" />
                Download résumé
              </a>
            </div>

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
              <Link to="/resume">
                Online résumé
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <p className="contact-meta">
              <span className="status-dot status-dot--ink" aria-hidden="true" />
              Delhi, India · Open to internships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
