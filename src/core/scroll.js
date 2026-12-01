import { $$, reduceMotion } from '../shared/dom.js';

// Barra de progreso de la página
function initScrollBar() {
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'scroll-bar' }));
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--sp', max > 0 ? scrollY / max : 0);
  }, { passive: true });
}

// Líneas de tiempo que se iluminan según se avanza
function initTimelines() {
  const timelines = $$('.c-timeline, [data-progress]');
  addEventListener('scroll', () => {
    timelines.forEach((timeline) => {
      if (!timeline.offsetParent) return;
      const r = timeline.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      timeline.style.setProperty('--p', p);
      [...timeline.children].forEach((li) => li.classList.toggle('lit', li.getBoundingClientRect().top < innerHeight * 0.6));
    });
  }, { passive: true });
}

// Parallax suave del texto de portada y de los vídeos de fondo
function initParallax() {
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking || reduceMotion) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = Math.min(scrollY, 900);
      $$('.hero-text, .c-hero-text').forEach((el) => {
        el.style.transform = `translateY(${y * 0.25}px)`;
        el.style.opacity = Math.max(0, 1 - y / 800);
      });
      $$('.bg-video').forEach((el) => (el.style.transform = `translateY(${y * 0.12}px) scale(1.08)`));
      ticking = false;
    });
  }, { passive: true });
}

export function initScrollEffects() {
  initTimelines();
  initScrollBar();
  document.addEventListener('click', (e) => { if (e.target.closest('[data-print]')) print(); });
  initParallax();
}
