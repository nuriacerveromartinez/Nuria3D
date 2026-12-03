import './why.css';
import { $, isCalm, reduceMotion } from '../../shared/dom.js';
import { IMG, why } from './data.js';

// El GIF dura 90 fotogramas × 80 ms; el pájaro se retira justo cuando acaba
const BIRD_MS = 90 * 80;
// MODO PRUEBA (temporal): el pájaro sale cada 30 s sin límite, aunque ya se haya abierto la hoja.
// Para volver al ritmo real, pon TEST = false.
const TEST = true;

// Que aparezca alguna vez mientras se lee, sin resultar pesado
// Con ?pajaro en la URL sale al segundo, para revisarlo sin esperar
const FIRST_MS = location.search.includes('pajaro') ? [1000, 1000] : TEST ? [30000, 30000] : [15000, 25000];
const EVERY_MS = TEST ? [30000, 30000] : [70000, 110000];
const RETRY_MS = [8000, 15000];
const MAX_VISITS = TEST ? Infinity : 4;

const rand = ([a, b]) => a + Math.random() * (b - a);

const ICON = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10.5L6 19.8V16h.5A2.5 2.5 0 0 1 4 13.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.6" cy="10" r="1.2" fill="currentColor"/><circle cx="12" cy="10" r="1.2" fill="currentColor"/><circle cx="15.4" cy="10" r="1.2" fill="currentColor"/></svg>';

const copy = () => (why.text.length ? why.text.map((p, i) => `<p style="--i:${i}">${p}</p>`).join('') : `<p class="why-soon">${why.soon}</p>`);

// Garabatos a mano alzada (decorativos): estrellitas junto a Nuria, subrayado del título y corazón de la firma
const STAR = '<path d="M12 2.5l2.6 6.1 6.6.5-5 4.3 1.6 6.5L12 16.4l-5.8 3.5 1.6-6.5-5-4.3 6.6-.5z"/>';
const doodle = (cls, box, path) => `<svg class="${cls}" viewBox="${box}" aria-hidden="true" focusable="false">${path}</svg>`;
const UNDERLINE = '<path d="M3 9c18-6 34 5 52-1s30-6 48 0 30 3 46-3 26 1 38 4"/>';
const HEART = '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>';

const sheetHtml = () => `
  <div class="why-backdrop" data-why-close></div>
  <section class="why-panel" tabindex="-1">
    <button type="button" class="why-close" data-why-close aria-label="Cerrar">×</button>
    <div class="why-body">
      <figure class="why-art">
        <span class="why-sun" aria-hidden="true"></span>
        ${doodle('why-star s1', '0 0 24 24', STAR)}${doodle('why-star s2', '0 0 24 24', STAR)}${doodle('why-star s3', '0 0 24 24', STAR)}
        <img src="${IMG}${why.image}" alt="${why.alt}" loading="lazy" decoding="async" />
      </figure>
      <div class="why-note">
        <p class="il-eyebrow">${why.eyebrow}</p>
        <h2 id="why-title">${why.title}</h2>
        ${doodle('why-underline', '0 0 190 14', UNDERLINE)}
        <div class="why-lines">${copy()}</div>
        ${why.text.length && why.sign ? `<p class="why-sign">${why.sign}${doodle('why-heart', '0 0 24 24', HEART)}</p>` : ''}
      </div>
    </div>
  </section>`;

function create() {
  const fab = Object.assign(document.createElement('button'), { type: 'button', className: 'why-fab', innerHTML: `${ICON}<i class="why-dot" aria-hidden="true"></i>`, title: why.button, hidden: true });
  fab.setAttribute('aria-label', why.button);
  fab.setAttribute('aria-haspopup', 'dialog');

  const bird = Object.assign(document.createElement('img'), { className: 'why-bird', alt: '', hidden: true });
  bird.setAttribute('aria-hidden', 'true');

  const sheet = Object.assign(document.createElement('div'), { id: 'il-why', className: 'why-sheet', innerHTML: sheetHtml(), hidden: true });
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-labelledby', 'why-title');

  document.body.append(bird, fab, sheet);
  return { fab, bird, sheet };
}

export function initWhy() {
  const { fab, bird, sheet } = create();
  let active = false;
  let seen = false;
  let visits = 0;
  let timer = 0;
  let birdData = null;
  let closing = 0;
  let byKeyboard = false;

  // ---- Hoja que sube desde abajo ----
  const behind = () => [$('main'), $('.nav'), $('.footer'), fab, $('.a11y-fab'), $('.to-top')].filter(Boolean);

  // Con ratón o dedo (e.detail > 0) no se muestra el foco; con teclado (Enter/Espacio, e.detail = 0) sí
  function open(e) {
    byKeyboard = e?.detail === 0;
    hideBird();
    clearTimeout(timer);
    clearTimeout(closing);
    seen = true;
    fab.classList.add('seen');
    sheet.hidden = false;
    document.documentElement.classList.add('why-lock');
    behind().forEach((n) => (n.inert = true));
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('open')));
    (byKeyboard ? $('.why-close', sheet) : $('.why-panel', sheet)).focus({ preventScroll: true });
  }

  function close(restoreFocus = true) {
    if (sheet.hidden) return;
    sheet.classList.remove('open');
    document.documentElement.classList.remove('why-lock');
    behind().forEach((n) => (n.inert = false));
    closing = setTimeout(() => (sheet.hidden = true), isCalm() || reduceMotion ? 0 : 420);
    if (restoreFocus && byKeyboard) fab.focus({ preventScroll: true });
    else document.activeElement?.blur();
    schedule(EVERY_MS);
  }

  // ---- Pajarito ----
  function hideBird() {
    bird.hidden = true;
    bird.classList.remove('on');
    fab.classList.remove('ducked');
  }

  function schedule(range) {
    clearTimeout(timer);
    if (!active || (seen && !TEST) || visits >= MAX_VISITS) return;
    timer = setTimeout(peek, rand(range));
  }

  // Cada vez sale en un sitio distinto del borde, sin tapar los botones de los extremos,
  // y una vez mira hacia un lado y la siguiente hacia el otro
  const GAP = 12;
  function place() {
    const half = bird.offsetWidth / 2;
    const left = $('.a11y-fab')?.getBoundingClientRect();
    const right = $('.to-top')?.getBoundingClientRect();
    const min = (left?.width ? left.right : 72) + GAP + half;
    const max = (right?.width ? right.left : innerWidth - 68) - GAP - half;
    const x = max > min ? min + Math.random() * (max - min) : innerWidth / 2;
    bird.style.left = `${x}px`;
    bird.classList.toggle('flip', visits % 2 === 1);
  }

  // No interrumpe si la persona está usando otra cosa: lo intenta un poco más tarde
  const busy = () =>
    document.hidden || !sheet.hidden || (!TEST && document.activeElement === fab) || !$('#lightbox').hidden || !$('#film').hidden || $('#a11y-panel')?.hidden === false;

  async function peek() {
    if (isCalm() || reduceMotion) return schedule(EVERY_MS);
    if (busy()) return schedule(RETRY_MS);
    try {
      birdData ??= fetch(`${IMG}${why.bird}`).then((r) => (r.ok ? r.blob() : Promise.reject(r)));
      const blob = await birdData;
      if (!active || busy()) return schedule(RETRY_MS);
      // Una URL nueva cada vez hace que el GIF empiece desde el primer fotograma
      if (bird.src.startsWith('blob:')) URL.revokeObjectURL(bird.src);
      bird.src = URL.createObjectURL(blob);
      bird.hidden = false;
      place();
      await bird.decode().catch(() => {});
      bird.classList.add('on');
      fab.classList.add('ducked');
      visits++;
      timer = setTimeout(() => {
        hideBird();
        schedule(EVERY_MS);
      }, BIRD_MS);
    } catch {
      birdData = null;
      hideBird();
    }
  }

  // ---- Eventos ----
  fab.addEventListener('click', open);
  bird.addEventListener('click', open);
  sheet.addEventListener('click', (e) => {
    if (e.target.closest('[data-why-close]')) close();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) close();
  });

  // Solo existe en la pestaña Ilustración
  document.addEventListener('tabchange', (e) => {
    active = e.detail.tab === 'ilustracion';
    fab.hidden = !active;
    if (active) return schedule(FIRST_MS);
    clearTimeout(timer);
    hideBird();
    close(false);
  });
}
