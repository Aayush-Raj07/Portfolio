import { useEffect, useRef } from 'react';

/**
 * Soft lime spotlight that trails the cursor across the whole page.
 * Fixed overlay, pointer-events none, mouse-only. Adds a subtle sheen on top
 * of the page without affecting contrast or layout.
 */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let x = targetX;
    let y = targetY;
    let raf = 0;

    const render = () => {
      raf = 0;
      if (motionQuery.matches) {
        element.style.transform = `translate3d(${targetX - 300}px, ${targetY - 300}px, 0)`;
        return;
      }
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      element.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      if (Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4) {
        raf = requestAnimationFrame(render);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      element.classList.add('is-active');
      schedule();
    };

    const onLeave = () => {
      element.classList.remove('is-active');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-spotlight" aria-hidden="true" />;
}
