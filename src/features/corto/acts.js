import { $, $$, reduceMotion } from '../../shared/dom.js';
import { actos } from './data.js';

// La pestaña se cuenta como una película en tres actos:
// cada acto abre con una tarjeta de título de cine y sus apartados llevan el rótulo «I · 01».
// En escritorio, un indicador fijo (I · II · III) marca el acto en el que se está.

export const actCard = (a) => `
    <header class="c-act-card" id="${a.id}">
      <p class="c-act-num">Acto ${a.num}</p>
      <h2 class="c-act-title">${a.title}</h2>
      <p class="c-act-line">${a.line}</p>
    </header>`;

// Envuelve los apartados de un acto: la variable --act alimenta el rótulo de cada apartado (CSS)
export const act = (a, content) => `
  <div class="c-act" style="--act:'${a.num}'">
    ${actCard(a)}
    <div class="c-wrap">${content}</div>
  </div>`;

export const actNav = () => `
  <nav class="c-act-nav" aria-label="Actos del corto">
    ${actos.map((a) => `<a href="#${a.id}" data-act-link="${a.id}"><span>${a.num}</span><small>${a.title}</small></a>`).join('')}
  </nav>`;

export function initActs(root) {
  const links = $$('[data-act-link]', root);
  const acts = $$('.c-act', root);
  if (!links.length) return;

  // Acto activo: el que ocupa la franja central de la pantalla
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const id = $('.c-act-card', e.target).id;
      links.forEach((l) => l.classList.toggle('on', l.dataset.actLink === id));
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  acts.forEach((a) => io.observe(a));

  // El indicador solo se muestra mientras se recorren los actos (no sobre el hero ni la sinopsis)
  const nav = $('.c-act-nav', root);
  const inView = new Set();
  const shown = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? inView.add(e.target) : inView.delete(e.target);
    nav.classList.toggle('show', inView.size > 0);
  });
  acts.forEach((a) => shown.observe(a));

  // El hash #acto-x no es una pestaña: el desplazamiento se hace aquí para no cambiar de pestaña
  links.forEach((l) => l.addEventListener('click', (e) => {
    e.preventDefault();
    $(`#${l.dataset.actLink}`, root).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }));
}
