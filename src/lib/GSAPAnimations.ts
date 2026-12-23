/* GSAP Animation Engine — Progressive Reveal + Cursor + Scroll-Triggers */
import { gsap } from 'gsap';

/* ---- 1. Cursor Spotlight (GSAP-driven) ---- */
export function initCursorSpotlight() {
  const el = document.querySelector('.cursor-spotlight')! as HTMLDivElement;
  if (!el) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let x = targetX;
  let y = targetY;

  function update() {
    x += (targetX - x) * 0.14;
    y += (targetY - y) * 0.14;
    el.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    requestAnimationFrame(update);
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    targetX = e.clientX; targetY = e.clientY;
  };

  window.addEventListener('pointermove', onMove, { passive: true });

  const tick = requestAnimationFrame(update);
  return () => {
    cancelAnimationFrame(tick);
    window.removeEventListener('pointermove', onMove);
  };
}

/* ---- 2. Progressive Scroll Reveals (GSAP + IntersectionObserver) ---- */
export function initScrollReveals() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced) {
    ;(document.querySelectorAll('.reveal:not(.is-visible)') as NodeListOf<HTMLElement>).forEach(
      (el) => el.classList.add('is-visible')
    );
    return;
  }

  const elements = Array.from<HTMLElement>(
    document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')
  );
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gsap.to(entry.target, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -12% 0px' }
  );

  elements.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/* ---- 4. scrollTrigger for background shifts ---- */
export function initScrollTriggers() {
  const scrubSections = document.querySelectorAll<HTMLElement>('[data-scrub]');
  if (!scrubSections.length) return;
  ;(gsap as any).to('[data-scrub]', {
    '--scroll-progress': 1, duration: 1, ease: 'none',
    scrollTrigger: {
      trigger: '[data-scrub]', start: 'top top', end: 'bottom bottom', scrub: 1,
    },
  });
}

/* ---- 5. Hover Pop-Out on card-facts buttons ---- */
export function initCardFactHovers() {
  const cards = document.querySelectorAll<HTMLElement>('.card-fact');
  if (!cards.length) return;

  cards.forEach((card) => {
    const btn: HTMLButtonElement | null = card.querySelector('button');
    if (!btn) return;

    ;(gsap as any).set(btn, { x: '100%', opacity: 0 });

    card.addEventListener('mouseenter', () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      ;(gsap as any).to(btn, { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' });
    });

    card.addEventListener('mouseleave', () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      ;(gsap as any).to(btn, { x: '100%', opacity: 0, duration: 0.3, ease: 'power2.in' });
    });
  });
}