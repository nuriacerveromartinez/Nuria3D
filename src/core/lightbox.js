import { $ } from '../shared/dom.js';

// Visor de imágenes: agrupa las `img[data-lb]` con el mismo valor y permite recorrerlas
export function initLightbox() {
  const lightbox = $('#lightbox');
  const lbImg = $('img', lightbox);
  let list = [];
  let index = 0;

  const show = (i) => {
    index = (i + list.length) % list.length;
    lbImg.src = list[index];
    lightbox.hidden = false;
  };

  document.addEventListener('click', (e) => {
    const im = e.target.closest('img[data-lb]');
    if (!im) return;
    list = [...document.querySelectorAll(`img[data-lb="${im.dataset.lb}"]`)].map((x) => x.src);
    show(list.indexOf(im.src));
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lbImg) show(index + 1);
    else lightbox.hidden = true;
  });
  addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') lightbox.hidden = true;
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });
}
