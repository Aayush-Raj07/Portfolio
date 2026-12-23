import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { NOTES, noteReadingMinutes } from '../data/notes';
import { getCaseStudy } from '../data/projects';

export function Notes() {
  return (
    <>
      <Seo path="/notes" />

      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Notes — Field journal</p>
          <h1 className="page-title">
            Notes from <em>the build.</em>
          </h1>
          <p className="page-lede">
            Three write-ups pulled from real decisions in CropCareAI, FocusHero and Len-Den —
            why the receipt parser has no OCR, why money is counted in whole paise, and what
            shipping a signed APK actually involves.
          </p>
        </div>
      </header>

      <section className="notes-page" aria-label="All notes">
        <div className="container">
          <div className="notes-index-grid">
            {NOTES.map((note) => {
              const study = getCaseStudy(note.projectSlug);
              const minutes = noteReadingMinutes(note);
              return (
                <article className="note-index-item reveal" key={note.slug}>
                  <Link className="note-index-card" to={`/notes/${note.slug}`}>
                    <div className="note-top">
                      <span className="note-index">{note.index}</span>
                      <span className="note-topic">{note.topic}</span>
                    </div>
                    <h2>{note.title}</h2>
                    <p>{note.summary}</p>
                    <span className="note-foot">
                      <span>{minutes} min read</span>
                      <span className="note-more">
                        Read note <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </span>
                    {study && (
                      <span className="note-project">
                        From the {study.title} build
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    )}
                  </Link>
                </article>
              );
            })}
          </div>

          <section className="notes-cta reveal" aria-labelledby="notes-cta-title">
            <div>
              <p className="eyebrow">The whole story</p>
              <h2 id="notes-cta-title">
                Every note started as <em>a real decision.</em>
              </h2>
              <p>
                Read how each product came together — the problem, the trade-offs, the tests
                and the limits I’m honest about.
              </p>
            </div>
            <div className="notes-cta-actions">
              <Link className="btn btn-primary" to="/#work">
                Browse case studies <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link className="btn btn-ghost" to="/resume">
                View résumé <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
