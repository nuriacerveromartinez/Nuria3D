import { $$, reduceMotion } from '../shared/dom.js';

const REVEAL = '.about-text, .path li, .work, .cta-end > *, .section h2, .section-sub, .card, .c-block > :not(.c-timeline), .tl-item, .c-gallery figure, .c-frames figure, .c-phases li, .c-facts, .c-light article, .cv-block > :not(.cv-cols), .cv-cols > div, .cv-item, .cv-band-part, .cv-tools li, .cv-traits li, .cv-rows li, .cv-langs li';

// Los vídeos de fondo solo se reproducen mientras se ven
function initBackgroundVideos() {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && !reduceMotion) target.play().catch(() => {});
      else target.pause();
    }
  });
  $$('.bg-video').forEach((v) => {
    v.addEventListener('playing', () => v.classList.add('on'), { once: true });
    observer.observe(v);
  });
}

// Aparición escalonada al hacer scroll
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      observer.unobserve(e.target);
      setTimeout(() => e.target.style.setProperty('--d', '0ms'), 1600);
    }
  }, { threshold: 0.12 });
  $$(REVEAL).forEach((el) => {
    const idx = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d', `${Math.min(idx, 8) * 70}ms`);
    el.classList.add('reveal');
    observer.observe(el);
  });
}

export function initReveals() {
  initBackgroundVideos();
  initReveal();
}
