import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/site';
import { usePrefersReducedMotion } from '../lib/hooks';
import { BrandMark } from './BrandMark';

export function Footer() {
  const reduced = usePrefersReducedMotion();

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <BrandMark size={34} />
          <div>
            <strong>Aayush Raj</strong>
            <span>Full-stack &amp; mobile developer · Delhi, India</span>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <Link to="/#work">Work</Link>
          <Link to="/#lab">Playground</Link>
          <Link to="/notes">Notes</Link>
          <Link to="/resume">Résumé</Link>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Aayush Raj. Designed &amp; built from scratch with React, Vite &amp; TypeScript.</p>
        <button type="button" className="footer-top-btn" onClick={backToTop}>
          Back to top
          <ArrowUp size={14} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
