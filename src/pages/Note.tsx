import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { Prose } from '../components/Prose';
import { Seo } from '../components/Seo';
import { Toc, type TocItem } from '../components/Toc';
import { getNote, noteReadingMinutes, type Note } from '../data/notes';
import { getCaseStudy } from '../data/projects';
import { NotFound } from './NotFound';

function tocForNote(note: Note): TocItem[] {
  return note.blocks
    .filter((block): block is Extract<(typeof note.blocks)[number], { kind: 'h2' }> => block.kind === 'h2')
    .map((block) => ({ id: block.id, text: block.text }));
}

export function Note() {
  const { slug } = useParams();
  const note = getNote(slug);
  const toc = useMemo<TocItem[]>(() => (note ? tocForNote(note) : []), [note]);

  if (!note) return <NotFound />;

  const study = getCaseStudy(note.projectSlug);
  const related = note.relatedNoteSlugs
    .map((relatedSlug) => getNote(relatedSlug))
    .filter((item): item is Note => Boolean(item));
  const primaryLink = study?.links[0];

  return (
    <article className={`note-page note-page--${note.accent}`}>
      <Seo path={`/notes/${note.slug}`} />

      <header className="page-hero page-hero--note">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/notes">Notes</Link>
              </li>
              <li aria-current="page">{note.topic}</li>
            </ol>
          </nav>
          <p className="eyebrow">
            Note {note.index} / {note.topic}
          </p>
          <h1 className="page-title page-title--note">{note.title}</h1>
          <p className="page-lede">{note.summary}</p>
          <div className="note-meta">
            <span>{noteReadingMinutes(note)} min read</span>
            {study && (
              <Link to={`/work/${study.slug}`}>
                Project: {study.title} <ArrowRight size={13} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="container note-layout">
        <div className="case-aside">
          <Toc items={toc} />
        </div>

        <div className="note-content">
          <Prose blocks={note.blocks} />

          {study && (
            <section className="note-cta" aria-labelledby="note-cta-title">
              <div>
                <p className="eyebrow">The product behind this note</p>
                <h2 id="note-cta-title">{study.title}</h2>
                <p>{study.tagline}</p>
              </div>
              <div className="note-cta-actions">
                <Link className="btn btn-primary" to={`/work/${study.slug}`}>
                  Read case study <ArrowRight size={15} aria-hidden="true" />
                </Link>
                {primaryLink && (
                  <a
                    className="btn btn-ghost"
                    href={primaryLink.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {primaryLink.kind === 'apk' ? (
                      <Download size={15} aria-hidden="true" />
                    ) : (
                      <ArrowUpRight size={15} aria-hidden="true" />
                    )}
                    {primaryLink.label}
                  </a>
                )}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <nav className="note-related" aria-label="Related notes">
              {related.map((item) => (
                <Link
                  className={`related-card note-card--${item.accent}`}
                  to={`/notes/${item.slug}`}
                  key={item.slug}
                >
                  <div className="note-top">
                    <span className="note-index">{item.index}</span>
                    <span className="note-topic">{item.topic}</span>
                  </div>
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                  <span className="note-foot">
                    <span>{noteReadingMinutes(item)} min read</span>
                    <span className="note-more">
                      Read next <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              ))}
            </nav>
          )}

          <div className="note-footer-nav">
            <Link className="text-link" to="/notes">
              <ArrowLeft size={15} aria-hidden="true" /> All notes
            </Link>
            <Link className="text-link" to="/#contact">
              Get in touch <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
