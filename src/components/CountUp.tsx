import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../lib/hooks';

type CountUpProps = {
  value: number;
  pad?: number;
  duration?: number;
  className?: string;
};

/**
 * Animated counter that starts when scrolled into view. The final value is
 * exposed to assistive tech once, and kept as the no-JS / reduced-motion value.
 */
export function CountUp({ value, pad = 0, duration = 1400, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const finalText = String(value).padStart(pad, '0');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reduced || !('IntersectionObserver' in window)) {
      element.textContent = finalText;
      return;
    }

    let frame = 0;
    element.textContent = String(0).padStart(pad, '0');

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = String(Math.round(value * eased)).padStart(pad, '0');
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          } else {
            element.textContent = finalText;
          }
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [duration, finalText, pad, reduced, value]);

  return (
    <>
      <span ref={ref} className={className} aria-hidden="true">
        {finalText}
      </span>
      <span className="sr-only">{finalText}</span>
    </>
  );
}
