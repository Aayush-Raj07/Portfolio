import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Seo, type SeoEntry } from '../components/Seo';
import { CASE_STUDIES } from '../data/projects';

const NOT_FOUND_SEO: SeoEntry = {
  title: 'Page not found — Aayush Raj',
  description:
    'That page does not exist. Explore Aayush Raj’s work: CropCareAI, FocusHero, Len-Den, technical notes and résumé.',
  image: '/og-image.png',
  imageAlt: 'Aayush Raj — Full-Stack & Mobile Developer',
  type: 'website',
  noindex: true,
  canonical: null,
};

export function NotFound() {
  return (
    <>
      <Seo path="/404" entry={NOT_FOUND_SEO} />

      <section className="not-found" aria-labelledby="not-found-title">
        <div className="container not-found-inner">
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
          <p className="eyebrow">Wrong turn</p>
          <h1 className="page-title" id="not-found-title">
            This page shipped <em>elsewhere.</em>
          </h1>
          <p className="page-lede">
            The URL doesn’t match anything here. The good stuff is one click away:
          </p>

          <div className="not-found-links">
            <Link className="btn btn-primary" to="/">
              <ArrowLeft size={16} aria-hidden="true" />
              Back home
            </Link>
            <Link className="btn btn-ghost" to="/notes">
              Read notes
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <nav className="not-found-work" aria-label="Case studies">
            {CASE_STUDIES.map((study) => (
              <Link key={study.slug} to={`/work/${study.slug}`}>
                {study.title}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
            <Link to="/resume">
              Résumé
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
