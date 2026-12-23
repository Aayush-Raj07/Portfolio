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
    let cancelled = false;
    const tryScroll = () => {
      if (cancelled) return;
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

    // Web-font swap can change the height of everything above the target;
    // wait for fonts before landing on the hash so the section isn't left
    // a hundred pixels off. Fonts are usually already cached, so this is
    // a microtask for ordinary in-page navigation.
    const start = () => {
      if (cancelled) return;
      frame = requestAnimationFrame(tryScroll);
    };
    if (document.fonts && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(start, start);
    } else {
      start();
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [location.key, location.pathname, location.hash]);

  return (
    <>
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
