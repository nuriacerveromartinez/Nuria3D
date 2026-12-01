import { I } from './data.js';

const rot = (i) => [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9][i % 6];

// Mesa de dibujo: hojas de storyboard apiladas con cinta, para pasar una a una o ampliar
export const sketchbook = (items) => `
      <div class="c-desk" data-sketchbook tabindex="0" aria-roledescription="carrusel de bocetos" aria-label="Storyboard">
        <div class="c-sheets">
          ${items
            .map(
              ([f, cap], i) => `
          <figure class="c-sheet" style="--r:${rot(i)}deg">
            <i class="tape tape-l"></i><i class="tape tape-r"></i>
            <img src="${I(f)}" alt="${cap}" data-lb="board" loading="lazy" draggable="false" />
            <figcaption><b>${String(i + 1).padStart(2, '0')}</b> ${cap}</figcaption>
          </figure>`,
            )
            .join('')}
        </div>
        <div class="c-sk-ctrl">
          <button class="c-arrow" data-sk-prev aria-label="Boceto anterior">←</button>
          <span class="c-sk-count" aria-live="polite"></span>
          <button class="c-arrow" data-sk-next aria-label="Boceto siguiente">→</button>
        </div>
        <ol class="c-sk-thumbs">
          ${items.map(([f, cap], i) => `<li><button type="button" aria-label="${cap}" style="--r:${rot(i + 3)}deg"><img src="${I(f)}" alt="" loading="lazy" draggable="false" /></button></li>`).join('')}
        </ol>
      </div>`;

export function initSketchbook(root) {
  root.querySelectorAll('[data-sketchbook]').forEach((box) => {
    const sheets = [...box.querySelectorAll('.c-sheet')];
    const thumbs = [...box.querySelectorAll('.c-sk-thumbs button')];
    const count = box.querySelector('.c-sk-count');
    let i = 0, startX = null;

    function go(n) {
      i = (n + sheets.length) % sheets.length;
      sheets.forEach((s, k) => {
        const d = k - i;
        s.dataset.pos = d < 0 ? 'past' : d === 0 ? 'now' : d > 2 ? 'far' : String(d);
        s.style.setProperty('--d', Math.max(0, d));
        s.inert = d !== 0;
      });
      thumbs.forEach((t, k) => t.classList.toggle('on', k === i));
      count.textContent = `${i + 1} / ${sheets.length}`;
    }

    box.querySelector('[data-sk-prev]').addEventListener('click', () => go(i - 1));
    box.querySelector('[data-sk-next]').addEventListener('click', () => go(i + 1));
    thumbs.forEach((t, k) => t.addEventListener('click', () => go(k)));
    box.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(i + 1);
      else if (e.key === 'ArrowLeft') go(i - 1);
    });
    box.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    box.addEventListener('pointerup', (e) => {
      if (startX !== null && Math.abs(e.clientX - startX) > 50) go(i + (e.clientX < startX ? 1 : -1));
      startX = null;
    });
    go(0);
  });
}
