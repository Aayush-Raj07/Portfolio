import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Download, FileText, Menu, X } from 'lucide-react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, NAV_ITEMS, RESUME_PDF_URL } from '../data/site';
import { prefersReducedMotion, scrollToId, useScrollSpy } from '../lib/hooks';
import { BrandMark } from './BrandMark';
import { GithubIcon, LinkedinIcon } from './ProjectVisuals';

const SECTION_IDS = ['work', 'lab', 'about', 'contact'] as const;
const isModifiedClick = (event: MouseEvent) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

function MobileMenu({
  active,
  onClose,
  onNavigate,
}: {
  active: string;
  onClose: (restoreFocus?: boolean) => void;
  onNavigate: (to: string) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose(true);
        return;
      }
      if (event.key !== 'Tab') return;
      const root = panelRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (event.shiftKey) {
        if (current === first || !root.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !root.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 901px)');
    const onChange = () => {
      if (query.matches) onClose(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [onClose]);

  const go = (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    onNavigate(to);
  };

  return (
    <div
      className="mobile-menu"
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="mobile-menu-head container">
        <Link className="brand" to="/" onClick={go('/')}>
          <BrandMark size={38} />
          <span className="brand-copy">
            <strong>Aayush Raj</strong>
            <small>Full-stack developer</small>
          </span>
        </Link>
        <button
          ref={closeRef}
          type="button"
          className="nav-toggle nav-toggle--close"
          aria-label="Close menu"
          onClick={() => onClose(true)}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <nav className="mobile-nav container" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item, index) => {
          const key = 'spyId' in item ? item.spyId : 'notes';
          const isActive = active === key;
          return (
            <a
              key={item.to}
              className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
              href={item.to}
              onClick={go(item.to)}
              aria-current={
                isActive ? (key === 'notes' ? 'page' : 'location') : undefined
              }
              style={{ '--i': index } as CSSProperties}
            >
              <span className="mobile-nav-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="mobile-nav-label">{item.label}</span>
              <ArrowUpRight className="mobile-nav-arrow" size={20} aria-hidden="true" />
            </a>
          );
        })}
      </nav>

      <div className="mobile-menu-foot container">
        <div className="mobile-menu-actions">
          <Link className="btn btn-primary" to="/resume" onClick={go('/resume')}>
            <FileText size={16} aria-hidden="true" />
            View résumé
          </Link>
          <a className="btn btn-ghost" href={RESUME_PDF_URL} download="Aayush-Raj-Resume.pdf">
            <Download size={16} aria-hidden="true" />
            Download PDF
          </a>
        </div>
        <div className="mobile-menu-socials">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="mobile-menu-social-row">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              <GithubIcon size={15} />
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <LinkedinIcon size={15} />
              LinkedIn
            </a>
          </div>
        </div>
        <p className="mobile-menu-status">
          <span className="status-dot" aria-hidden="true" />
          Delhi, India · Open to software engineering internships
        </p>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHome = pathname === '/';
  const spy = useScrollSpy(SECTION_IDS, isHome);
  const active = isHome
    ? spy
    : pathname.startsWith('/work')
      ? 'work'
      : pathname.startsWith('/notes')
        ? 'notes'
        : '';

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const observer =
      'ResizeObserver' in window ? new ResizeObserver(onScroll) : null;
    observer?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    }
  }, []);

  const navigateTo = useCallback(
    (to: string) => {
      const [rawPath, targetHash] = to.split('#');
      const destination = rawPath || '/';
      if (targetHash && pathname === destination) {
        setMenuOpen(false);
        const moved = scrollToId(targetHash);
        window.history.replaceState(window.history.state, '', `${destination}#${targetHash}`);
        if (moved) {
          document.getElementById(targetHash)?.focus({ preventScroll: true });
        }
        return;
      }
      setMenuOpen(false);
      navigate(to);
    },
    [navigate, pathname],
  );

  const onNavClick = (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    navigateTo(to);
  };

  const onBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event)) return;
    if (pathname === '/') {
      event.preventDefault();
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      if (window.location.hash) {
        window.history.replaceState(window.history.state, '', '/');
      }
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div
          className="scroll-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${progress})` }}
        />
        <div className="container nav-wrap">
          <Link className="brand" to="/" aria-label="Aayush Raj — home" onClick={onBrandClick}>
            <BrandMark size={38} />
            <span className="brand-copy">
              <strong>Aayush Raj</strong>
              <small>Full-stack developer</small>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const key = 'spyId' in item ? item.spyId : 'notes';
              const isActive = active === key;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={
                    isActive ? (key === 'notes' ? 'page' : 'location') : undefined
                  }
                  onClick={onNavClick(item.to)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Link
              className="nav-resume"
              to="/resume"
              aria-current={pathname === '/resume' ? 'page' : undefined}
            >
              <FileText size={15} aria-hidden="true" />
              <span>Résumé</span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <MobileMenu
          active={active}
          onClose={closeMenu}
          onNavigate={navigateTo}
        />
      )}
    </>
  );
}
