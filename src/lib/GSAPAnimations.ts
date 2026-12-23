/* GSAP Animation Engine — visible color + motion layer
   - initHeroIntro(): GSAP entrance timeline for the home hero
   - initCursorAura(): GSAP quickTo cursor-reactive parallax on glows
   - initCardFactHovers(): GSAP hover pop-out on project fact cards
   - initScrollTriggers(): rAF scroll-scrubbed hue + section rules
   All functions no-op under prefers-reduced-motion. */
import { gsap } from 'gsap';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- 1. Hero entrance ---- */
export function initHeroIntro() {
  if (prefersReducedMotion()) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;

  const targets = hero.querySelectorAll<HTMLElement>(
    '.hero-eyebrow, .hero-title, .hero-sub, .hero-actions, .hero-panel-wrap, .stats-strip',
  );
  if (!targets.length) return;

  gsap.fromTo(
    targets,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.085,
      delay: 0.05,
      clearProps: 'transform,opacity',
    },
  );
}

/* ---- 2. Cursor-reactive aura (GSAP quickTo parallax) ---- */
export function initCursorAura() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const layers = [
    { el: document.querySelector<HTMLElement>('.hero-glow--one'), depth: 26 },
    { el: document.querySelector<HTMLElement>('.hero-glow--two'), depth: -34 },
    { el: document.querySelector<HTMLElement>('.aurora-blob--violet'), depth: -22 },
    { el: document.querySelector<HTMLElement>('.aurora-blob--cyan'), depth: 18 },
  ].filter((layer): layer is { el: HTMLElement; depth: number } => Boolean(layer.el));

  if (!layers.length) return;

  const movers = layers.map(({ el, depth }) => ({
    x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }),
    y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' }),
    depth,
  }));

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    movers.forEach((mover) => {
      mover.x(nx * mover.depth);
      mover.y(ny * mover.depth);
    });
  };

  window.addEventListener('pointermove', onMove, { passive: true });
}

/* ---- 3. Hover pop-out on project fact cards (delegated so it survives route changes) ---- */
export function initCardFactHovers() {
  if (prefersReducedMotion()) return;

  let active: HTMLElement | null = null;

  const pop = (card: HTMLElement) => {
    gsap.to(card, {
      y: -6,
      scale: 1.04,
      duration: 0.28,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    const value = card.querySelector<HTMLElement>('dd');
    if (value) {
      gsap.to(value, { scale: 1.06, transformOrigin: 'left center', duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
    }
  };

  const reset = (card: HTMLElement) => {
    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.32,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    const value = card.querySelector<HTMLElement>('dd');
    if (value) {
      gsap.to(value, { scale: 1, duration: 0.32, ease: 'power3.out', overwrite: 'auto' });
    }
  };

  const onOver = (event: Event) => {
    if (event instanceof PointerEvent && event.pointerType === 'touch') return;
    const target = event.target as Element | null;
    const card = target?.closest?.<HTMLElement>('.card-fact');
    if (!card || card === active) return;
    if (active) reset(active);
    active = card;
    pop(card);
  };

  const onOut = (event: Event) => {
    const target = event.target as Element | null;
    const card = target?.closest?.<HTMLElement>('.card-fact');
    if (!card) return;
    const related = (event as MouseEvent).relatedTarget as Node | null;
    if (related && card.contains(related)) return;
    reset(card);
    if (active === card) active = null;
  };

  document.addEventListener('pointerover', onOver, { passive: true });
  document.addEventListener('pointerout', onOut, { passive: true });
}

/* ---- 4. Scroll-scrubbed color shifts ----
   Sets --scroll-progress (0..1 page) for the aurora hue-rotate and
   --scrub (0..1 per [data-scrub] section) for the colored section rules. */
export function initScrollTriggers() {
  if (prefersReducedMotion()) return;

  const root = document.documentElement;
  let raf = 0;

  const update = () => {
    raf = 0;
    const max = root.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.style.setProperty('--scroll-progress', progress.toFixed(4));

    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>('[data-scrub]').forEach((section) => {
      const rect = section.getBoundingClientRect();
      const scrub = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      section.style.setProperty('--scrub', scrub.toFixed(3));
    });
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
