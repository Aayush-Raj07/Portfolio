import { useEffect, useRef } from 'react';

type Ripple = { x: number; y: number; age: number };

/**
 * Canvas dot-matrix behind the hero. Dots light up around the cursor, ripple
 * outward on click and catch a wave of light when the page scrolls.
 * Pauses off-screen or when the tab is hidden; reduced motion gets a single
 * static frame with no animation loop.
 */
export function SignalGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let spacing = 46;
    let cols = 0;
    let rows = 0;

    let raf = 0;
    let running = false;
    let inView = true;
    let last = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    let ripples: Ripple[] = [];
    let scrollPulse = 0;
    let scanY = -80;
    let lastScrollY = window.scrollY;

    const draw = (dt: number, staticMode = false) => {
      ctx.clearRect(0, 0, width, height);
      const padX = (width - (cols - 1) * spacing) / 2;
      const padY = (height - (rows - 1) * spacing) / 2;

      if (!staticMode) {
        if (scrollPulse > 0.01) {
          scanY += dt * 620;
          scrollPulse *= Math.exp(-dt * 2.4);
          if (scanY > height + 120 || scrollPulse < 0.012) scrollPulse = 0;
        }
        for (const ripple of ripples) ripple.age += dt;
        ripples = ripples.filter((ripple) => ripple.age < 1.15);
      }

      const reach = width < 640 ? 132 : 184;
      const palette = [
        [200, 245, 96],
        [95, 230, 224],
        [185, 166, 255],
        [255, 189, 107],
      ];

      for (let row = 0; row < rows; row += 1) {
        const y = padY + row * spacing;
        for (let col = 0; col < cols; col += 1) {
          const x = padX + col * spacing;
          const palettePos =
            ((col / Math.max(1, cols - 1)) * 0.6 + (row / Math.max(1, rows - 1)) * 0.4) *
            (palette.length - 1);
          const paletteIndex = Math.min(palette.length - 2, Math.floor(palettePos));
          const paletteMix = palettePos - paletteIndex;
          const accentA = palette[paletteIndex];
          const accentB = palette[paletteIndex + 1];
          const accentR = accentA[0] + (accentB[0] - accentA[0]) * paletteMix;
          const accentG = accentA[1] + (accentB[1] - accentA[1]) * paletteMix;
          const accentBl = accentA[2] + (accentB[2] - accentA[2]) * paletteMix;
          let energy = 0;

          if (staticMode) {
            energy = 0.24 * (0.5 + 0.5 * Math.sin(col * 0.52 + row * 0.38));
          } else {
            if (pointer.active) {
              const distance = Math.hypot(x - pointer.x, y - pointer.y);
              if (distance < reach) {
                const falloff = 1 - distance / reach;
                energy += falloff * falloff * 0.95;
              }
            }
            if (ripples.length) {
              const span = Math.max(width, height) * 0.95;
              for (const ripple of ripples) {
                const radius = ripple.age * span + 10;
                const d = Math.hypot(x - ripple.x, y - ripple.y);
                const band = Math.exp(-Math.pow((d - radius) / 30, 2));
                energy += band * (1 - ripple.age / 1.15) * 0.9;
              }
            }
            if (scrollPulse > 0) {
              const band = Math.exp(-Math.pow((y - scanY) / 42, 2));
              energy += band * scrollPulse * 0.85;
            }
          }

          const e = Math.min(1, Math.max(0, energy));
          const alpha = 0.105 + e * 0.78;
          const radius = 1.15 + e * 2.05;
          const red = Math.round(232 + (accentR - 232) * e);
          const green = Math.round(232 + (accentG - 232) * e);
          const blue = Math.round(212 + (accentBl - 212) * e);

          ctx.fillStyle = `rgba(${red},${green},${blue},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();

          if (e > 0.45) {
            ctx.strokeStyle = `rgba(${Math.round(accentR)},${Math.round(accentG)},${Math.round(accentBl)},${((e - 0.45) * 0.5).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(x, y, radius + 4.5, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      draw(dt);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced || !inView || document.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spacing = width < 640 ? 38 : width < 1024 ? 42 : 46;
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      if (reduced) draw(0, true);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced || event.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= -40 && y >= -40 && x <= rect.width + 40 && y <= rect.height + 40) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        ripples.push({ x, y, age: 0 });
        if (ripples.length > 4) ripples.shift();
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastScrollY);
      lastScrollY = y;
      if (reduced || delta === 0 || delta > 180) return;
      if (scrollPulse < 0.08) scanY = -40;
      scrollPulse = Math.min(1, scrollPulse + delta * 0.022);
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      stop();
      if (reduced) {
        pointer.active = false;
        ripples = [];
        scrollPulse = 0;
        draw(0, true);
      } else {
        start();
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (inView) start();
          else stop();
        },
        { rootMargin: '80px' },
      );
      observer.observe(canvas);
    } else {
      start();
    }

    if (reduced) draw(0, true);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      stop();
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="signal-grid" aria-hidden="true" />;
}
