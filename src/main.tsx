import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './styles.css';
import App from './App';

document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// GSAP animation engine — runs after first paint
// Reveal-on-scroll stays with the existing useRevealOnScroll hook in Layout.tsx
setTimeout(() => {
  import('./lib/GSAPAnimations').then((mod) => {
    mod.initHeroIntro();
    mod.initCursorAura();
    mod.initCardFactHovers();
    mod.initScrollTriggers();
  });
}, 120);