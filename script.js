document.documentElement.classList.add("js");

const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰'}));

// Natural portrait blink: one quick close/open every 15 seconds.
// Skip it when the visitor prefers reduced motion or the tab is backgrounded.
const portraitFrame = document.querySelector('.portrait-frame');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (portraitFrame && !prefersReducedMotion.matches) {
  window.setInterval(() => {
    if (document.visibilityState !== 'visible' || portraitFrame.classList.contains('is-blinking')) return;
    portraitFrame.classList.add('is-blinking');
    window.setTimeout(() => portraitFrame.classList.remove('is-blinking'), 145);
  }, 15000);
}

// Animated activity preview (decorative, not real user activity data).
const heatmap=document.getElementById('heatmap');
if(heatmap){for(let i=0;i<91;i++){const cell=document.createElement('span');cell.className='heat-cell';cell.style.setProperty('--cell-index',i);heatmap.appendChild(cell)}}

// Scroll reveals: content remains visible when motion is reduced or JS is unavailable.
const revealItems=document.querySelectorAll('[data-reveal]');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}})},{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealItems.forEach(item=>revealObserver.observe(item));
}else{revealItems.forEach(item=>item.classList.add('is-visible'))}

// Scroll progress indicator.
const progress=document.querySelector('.scroll-progress span');
let ticking=false;
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const amount=max>0?(window.scrollY/max)*100:0;if(progress)progress.style.width=`${amount}%`;ticking=false};
window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(updateProgress);ticking=true}},{passive:true});
updateProgress();

// Soft pointer spotlight on project cards; native cursor is intentionally preserved.
if(window.matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.project-card, .toolkit-card').forEach(card=>card.addEventListener('pointermove',event=>{const rect=card.getBoundingClientRect();card.style.setProperty('--mx',`${event.clientX-rect.left}px`);card.style.setProperty('--my',`${event.clientY-rect.top}px`)}));
}

// Highlight the current section in the navigation.
const navLinks=[...document.querySelectorAll('.nav a')];
const sections=navLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`))}})},{rootMargin:'-25% 0px -65% 0px'});sections.forEach(section=>sectionObserver.observe(section))}
