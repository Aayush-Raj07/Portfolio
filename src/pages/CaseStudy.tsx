import { useMemo, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { Prose } from '../components/Prose';
import {
  CropCareVisual,
  FocusHeroVisual,
  GithubIcon,
  LenDenVisual,
} from '../components/ProjectVisuals';
import { Seo } from '../components/Seo';
import { TiltCard } from '../components/TiltCard';
import { Toc, type TocItem } from '../components/Toc';
import { getNote, noteReadingMinutes, type Note } from '../data/notes';
import {
  getAdjacentStudies,
  getCaseStudy,
  type CaseStudy as CaseStudyData,
  type CaseStudyLink,
} from '../data/projects';
import { NotFound } from './NotFound';

const VISUALS: Record<CaseStudyData['visual'], ReactNode> = {
  cropcare: <CropCareVisual />,
  focushero: <FocusHeroVisual />,
  lenden: <LenDenVisual />,
};

function tocFromBlocks(study: CaseStudyData): TocItem[] {
  return study.blocks
    .filter(
      (block): block is Extract<(typeof study.blocks)[number], { kind: 'h2' }> =>
        block.kind === 'h2',
    )
    .map((block) => ({ id: block.id, text: block.text }));
}

function CaseLinks({ links }: { links: CaseStudyLink[] }) {
  return (
    <div className="case-links">
      {links.map((link) => (
        <a
          key={link.label}
          className={`btn ${link.primary ? 'btn-primary' : 'btn-ghost'}`}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.kind === 'source' ? (
            <GithubIcon size={16} />
          ) : link.kind === 'apk' ? (
            <Download size={16} aria-hidden="true" />
          ) : (
            <ArrowUpRight size={16} aria-hidden="true" />
          )}
          {link.label}
        </a>
      ))}
    </div>
  );
}

function RelatedNotes({ notes }: { notes: Note[] }) {
  if (!notes.length) return null;
  return (
    <section className="case-related" aria-labelledby="related-notes-title">
      <p className="eyebrow">Notes from this build</p>
      <h2 id="related-notes-title">
        Go deeper on the <em>hard parts.</em>
      </h2>
      <div className="related-list">
        {notes.map((note) => (
          <Link
            className={`related-card note-card--${note.accent}`}
            to={`/notes/${note.slug}`}
            key={note.slug}
          >
            <div className="note-top">
              <span className="note-index">{note.index}</span>
              <span className="note-topic">{note.topic}</span>
            </div>
            <strong>{note.title}</strong>
            <p>{note.summary}</p>
            <span className="note-foot">
              <span>{noteReadingMinutes(note)} min read</span>
              <span className="note-more">
                Read note <ArrowRight size={14} aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CaseStudy() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);
  const toc = useMemo<TocItem[]>(() => (study ? tocFromBlocks(study) : []), [study]);

  if (!study) return <NotFound />;

  const { previous, next } = getAdjacentStudies(study.slug);
  const related = study.relatedNotes
    .map((noteSlug) => getNote(noteSlug))
    .filter((note): note is Note => Boolean(note));

  return (
    <article className={`case-page case-page--${study.visual}`}>
      <Seo path={`/work/${study.slug}`} />

      <header className="case-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/#work">Work</Link>
              </li>
              <li aria-current="page">{study.title}</li>
            </ol>
          </nav>

          <div className="case-head">
            <div className="case-head-copy">
              <p className="eyebrow">
                {study.index} / {study.meta}
              </p>
              <h1 className="case-title">{study.title}</h1>
              <p className="case-tagline">{study.tagline}</p>
              <p className="case-lede">{study.description}</p>
              <CaseLinks links={study.links} />
            </div>

            <aside className="case-facts" aria-label={`${study.title} at a glance`}>
              <dl className="case-fact-list">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="project-stack case-stack" aria-label={`${study.title} tech stack`}>
                {study.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="case-stage reveal">
            <TiltCard className="tilt--visual" maxTilt={2}>
              {VISUALS[study.visual]}
            </TiltCard>
          </div>
        </div>
      </header>

      <div className="container case-layout">
        <div className="case-aside">
          <Toc items={toc} />
        </div>

        <div className="case-content">
          <Prose blocks={study.blocks} />
          <RelatedNotes notes={related} />

          <nav className="case-pager" aria-label="More case studies">
            <Link className="pager-link" to={`/work/${previous.slug}`}>
              <span className="pager-dir">
                <ArrowLeft size={14} aria-hidden="true" /> Previous
              </span>
              <strong>{previous.title}</strong>
              <small>{previous.tagline}</small>
            </Link>
            <Link className="pager-link pager-link--next" to={`/work/${next.slug}`}>
              <span className="pager-dir">
                Next <ArrowRight size={14} aria-hidden="true" />
              </span>
              <strong>{next.title}</strong>
              <small>{next.tagline}</small>
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}
