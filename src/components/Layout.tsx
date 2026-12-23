import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useRevealOnScroll } from '../lib/hooks';
import { CursorSpotlight } from './CursorSpotlight';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const previousPath = useRef(location.pathname);
  const previousKey = useRef(location.key);

  useRevealOnScroll(location.pathname);

  useLayoutEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;
    const pathChanged = previousPath.current !== location.pathname;
    const keyChanged = previousKey.current !== location.key;
    previousPath.current = location.pathname;
    previousKey.current = location.key;

    const hash = location.hash.replace(/^#/, '');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!hash) {
      if (keyChanged) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (pathChanged) mainRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    if (!isFirst && !keyChanged) return;

    let attempts = 0;
    let frame = 0;
    const tryScroll = () => {
      const target = document.getElementById(hash);
      if (target) {
        const instant = isFirst || pathChanged || reduced;
        target.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
        if (hash !== 'main') target.focus({ preventScroll: true });
        return;
      }
      if (attempts < 24) {
        attempts += 1;
        frame = requestAnimationFrame(tryScroll);
      }
    };
    frame = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.pathname, location.hash]);

  return (
    <>
      <div className="aurora-bg" aria-hidden="true">
        <span className="aurora-blob aurora-blob--lime" />
        <span className="aurora-blob aurora-blob--violet" />
        <span className="aurora-blob aurora-blob--cyan" />
        <span className="aurora-blob aurora-blob--amber" />
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CursorSpotlight />
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="site-main">
        <div className="route" key={location.pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
