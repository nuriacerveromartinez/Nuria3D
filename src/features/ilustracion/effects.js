import { reduceMotion } from '../../shared/dom.js';

const REVEAL = '.il-block > h2, .il-block > .il-sub, .il-section-heading, .il-protagonist, .il-friends-heading, .il-friend-card, .il-book-section .book-ctrl, .il-art-figure';

// Botones [data-scroll-to] que llevan a una sección de la pestaña
function initScrollButtons(el) {
  el.querySelectorAll('[data-scroll-to]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.scrollTo);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });
}

// El fondo y los acentos cambian según la sección que cruza el centro de la pantalla
function initMood(el) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) document.body.dataset.mood = e.target.dataset.mood;
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  el.querySelectorAll('[data-mood]').forEach((s) => observer.observe(s));
}

// Entrada y salida: los elementos aparecen al entrar en pantalla y se retiran hacia arriba al salir
function initReveal(el) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const t = e.target;
        if (e.isIntersecting) {
          t.style.setProperty('--d', t.dataset.delay);
          t.classList.remove('out');
          t.classList.add('in');
        } else {
          t.style.setProperty('--d', '0ms');
          t.classList.remove('in');
          t.classList.toggle('out', e.boundingClientRect.top < 0);
        }
      }
    },
    { threshold: 0.12 },
  );
  el.querySelectorAll(REVEAL).forEach((node) => {
    node.dataset.delay = `${Math.min([...node.parentElement.children].indexOf(node), 6) * 80}ms`;
    node.classList.add('reveal', 'il-reveal');
    observer.observe(node);
  });
}

export function initEffects(el) {
  initScrollButtons(el);
  initMood(el);
  initReveal(el);
}
