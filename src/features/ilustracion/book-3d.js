import { ease } from '../../shared/dom.js';
import { leaves, bookSpeech } from './plates.js';

const FLIP_MS = 1150;
const PEEK = 7;
const rad = (d) => (d * Math.PI) / 180;

// Libro 3D: cada hoja gira sobre su lomo y el resto de la pila se ajusta a su ángulo
export function initBook(el) {
  const wrap = el.querySelector('#book-wrap');
  const pos = el.querySelector('#book-pos');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = leaves.length;
  let n = 0; // hojas ya pasadas

  // Estado de animación por hoja: ángulo actual y trayecto hacia el objetivo
  const L = [...el.querySelectorAll('.leaf')].map((node, i) => ({ node, i, a: 0, from: 0, to: 0, t0: 0, dur: 1, running: false }));
  let raf = 0;

  function paint(l) {
    const a = l.a;
    // Mantener la hoja girando delante de ambas pilas evita que el contenido inferior la atraviese
    const stack = l.running ? N + 1 : a < 90 ? N - l.i : l.i + 1;
    const lift = Math.sin(rad(a)) * 18;
    l.node.style.transform = `translateZ(${stack * 0.6 + lift}px) rotateY(${-a}deg)`;
    const s = (l.running ? Math.sin(rad(a)) * 0.24 : 0).toFixed(3);
    l.node.style.setProperty('--sh', s);
  }

  function paintBook() {
    const p0 = L[0].a / 180;
    const pN = L[N - 1].a / 180;
    wrap.style.setProperty('--s', (-0.5 * (1 - p0) + 0.5 * pN).toFixed(4));
    wrap.style.setProperty('--open', (p0 * (1 - pN)).toFixed(4));
    // Grosor del taco de páginas a cada lado, proporcional a las hojas que quedan en él
    const turned = L.reduce((s, l) => s + l.a / 180, 0) / N;
    wrap.style.setProperty('--tl', (turned * (1 - pN)).toFixed(4));
    wrap.style.setProperty('--tr', (1 - turned).toFixed(4));
    wrap.style.setProperty('--b', Math.min(1, p0 * 4).toFixed(3));
  }

  function tick(now) {
    let busy = false;
    for (const l of L) {
      if (!l.running) continue;
      const t = Math.min(1, (now - l.t0) / l.dur);
      l.a = l.from + (l.to - l.from) * ease(t);
      if (t < 1) busy = true;
      else l.running = false;
      paint(l);
    }
    paintBook();
    raf = busy ? requestAnimationFrame(tick) : 0;
  }

  function aim(l, to, dur) {
    if (l.to === to && (l.running || l.a === to)) return;
    l.from = l.a;
    l.to = to;
    l.t0 = performance.now();
    // El tiempo es proporcional al recorrido, así que un cambio de sentido a mitad sigue siendo fluido
    l.dur = reduce ? 1 : Math.max(250, dur * (Math.abs(to - l.a) / 180));
    l.running = true;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  const rest = (l) => (l.i < n ? 180 : 0);

  function update() {
    L.forEach((l) => aim(l, rest(l), FLIP_MS));
    wrap.classList.toggle('is-closed', n === 0);
    pos.textContent = n === 0 ? 'Portada' : n === N ? 'Contraportada' : `Páginas ${n * 2 - 1} – ${n * 2}`;
    el.querySelector('#book-prev').disabled = n === 0;
    el.querySelector('#book-next').disabled = n === N;
    el.querySelector('#book-listen').dataset.speak = bookSpeech[n][0];
    el.querySelector('#book-listen').dataset.speakEn = bookSpeech[n][1];
  }
  const go = (d) => {
    const m = Math.max(0, Math.min(N, n + d));
    if (m === n) return;
    n = m;
    update();
  };

  // Un pequeño “asomo” de la página al pasar el ratón por la hoja que se pasaría a continuación
  const peekable = (l) => l.i === n || l.i === n - 1;
  L.forEach((l) => {
    l.node.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !peekable(l) || l.running) return;
      aim(l, l.i < n ? 180 - PEEK : PEEK, 450);
    });
    l.node.addEventListener('pointerleave', () => aim(l, rest(l), 450));
    l.node.addEventListener('click', () => {
      if (peekable(l)) go(l.i < n ? -1 : 1);
    });
  });

  el.querySelector('#book-prev').addEventListener('click', () => go(-1));
  el.querySelector('#book-next').addEventListener('click', () => go(1));
  addEventListener('keydown', (e) => {
    // Con la hoja «¿Por qué este libro?» abierta, las flechas no pasan páginas por detrás
    if (el.hidden || document.documentElement.classList.contains('why-lock')) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });

  L.forEach(paint);
  paintBook();
  update();
}
