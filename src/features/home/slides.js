import { $, $$, reduceMotion } from '../../shared/dom.js';

// Carrusel de portadas del resumen: cambia solo con fundido y se detiene si la pestaña no está a la vista
export function initSlides(root) {
  $$('[data-slides]', root).forEach((box) => {
    const slides = $$('.slide', box);
    const dots = $$('.slide-dots i', box);
    let i = 0;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    };
    if (!reduceMotion) setInterval(() => !$('#tab-inicio').hidden && show(i + 1), 3200);
    show(0);
  });
}
