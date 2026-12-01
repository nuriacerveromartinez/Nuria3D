import { $, reduceMotion } from '../../shared/dom.js';

// Carrusel de referentes: avanza solo, con flechas, puntos y gesto de arrastre
export function initCarousel() {
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('.c-track');
    const frames = [...track.children];
    const dotsBox = root.querySelector('.c-dots');
    let i = 0, timer, startX = null;
    const perView = () => (innerWidth < 640 ? 1 : innerWidth < 1000 ? 2 : 3);
    const maxIdx = () => frames.length - perView();
    frames.forEach((_, n) => dotsBox.insertAdjacentHTML('beforeend', `<button aria-label="Ir a ${n + 1}"></button>`));
    const dots = [...dotsBox.children];

    function go(n) {
      i = n > maxIdx() ? 0 : n < 0 ? maxIdx() : n;
      const step = frames.length > 1 ? frames[1].offsetLeft - frames[0].offsetLeft : 0;
      track.style.transform = `translateX(${-i * step}px)`;
      frames.forEach((f, k) => f.classList.toggle('active', k >= i && k < i + perView()));
      dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.hidden = k > maxIdx(); });
    }
    const play = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => !$('#tab-corto').hidden && go(i + 1), 4500); };
    const move = (n) => { go(n); play(); };

    root.querySelector('[data-prev]').addEventListener('click', () => move(i - 1));
    root.querySelector('[data-next]').addEventListener('click', () => move(i + 1));
    dots.forEach((d, k) => d.addEventListener('click', () => move(k)));
    root.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    root.addEventListener('pointerup', (e) => {
      if (startX !== null && Math.abs(e.clientX - startX) > 40) move(i + (e.clientX < startX ? 1 : -1));
      startX = null;
    });
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', play);
    addEventListener('resize', () => go(Math.min(i, maxIdx())));
    new ResizeObserver(() => go(Math.min(i, maxIdx()))).observe(root);
    go(0);
    play();
  });
}
