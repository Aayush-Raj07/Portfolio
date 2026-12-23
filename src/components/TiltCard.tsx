import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../lib/hooks';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. Use 0 for a spotlight-only card. */
  maxTilt?: number;
  glare?: boolean;
};

/**
 * Pointer-reactive card: tilts gently toward the cursor (mouse only) and moves
 * a soft lime spotlight with it. Disabled for touch and reduced motion.
 */
export function TiltCard({ children, className = '', maxTilt = 3, glare = true }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(
    () => () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    },
    [],
  );

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      element.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      if (maxTilt > 0) {
        element.style.setProperty('--ry', `${((px - 0.5) * maxTilt * 2).toFixed(2)}deg`);
        element.style.setProperty('--rx', `${((0.5 - py) * maxTilt * 2).toFixed(2)}deg`);
        element.dataset.tilting = 'true';
      }
    });
  };

  const handleLeave = () => {
    const element = ref.current;
    if (!element) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    element.style.setProperty('--rx', '0deg');
    element.style.setProperty('--ry', '0deg');
    delete element.dataset.tilting;
  };

  return (
    <div
      ref={ref}
      className={`tilt ${maxTilt > 0 ? 'tilt--rotates' : 'tilt--spot'} ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
    >
      {children}
      {glare && <span className="tilt__glare" aria-hidden="true" />}
    </div>
  );
}
