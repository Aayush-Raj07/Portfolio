/* Restrained GSAP layer — motion only where it adds clarity.
   - initHeroIntro(): staggered entrance for the home hero
   - initPlateDrift(): subtle scroll-linked image drift on project plates
   Both no-op under prefers-reduced-motion. */
import { gsap } from 'gsap';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- 1. Hero entrance ---- */
export function initHeroIntro() {
  if (prefersReducedMotion()) return;
  const items = Array.from(document.querySelectorAll<HTMLElement>('.hero-anim'));
  if (!items.length) return;

  gsap.fromTo(
    items,
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.85,
      ease: 'power3.out',
      stagger: 0.075,
      delay: 0.04,
      clearProps: 'transform,opacity',
      overwrite: 'auto',
    },
  );
}

/* ---- 2. Scroll-linked plate drift (a few pixels, never distracting) ---- */
export function initPlateDrift() {
  if (prefersReducedMotion()) return;

  let raf = 0;

  const update = () => {
    raf = 0;
    const vh = window.innerHeight || 1;
    document.querySelectorAll<HTMLElement>('[data-drift]').forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const center = rect.top + rect.height / 2;
      const ratio = (center - vh / 2) / vh;
      const drift = Math.max(-10, Math.min(10, ratio * -12));
      element.style.setProperty('--drift', `${drift.toFixed(2)}px`);
    });
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
