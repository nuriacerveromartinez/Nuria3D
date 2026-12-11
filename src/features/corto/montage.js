import { $, $$, reduceMotion } from '../../shared/dom.js';
import { I, escenas, escenaImg } from './data.js';

// Escaleta como mesa de montaje: un monitor con el plano activo y una línea de tiempo con los 7 clips.
// En escritorio la sección se queda fija mientras se hace scroll y el cabezal avanza de plano en plano;
// en móvil (o sin espacio) funciona solo con los clips.
const pad = (n) => String(n).padStart(2, '0');

export const montage = () => `
      <div class="c-edit-scroll" data-montage style="--n:${escenas.length}">
        <div class="c-edit">
          <div class="c-monitor">
            <div class="c-screen">
              ${escenas.map(([n, t], i) => `<img src="${I(escenaImg[i])}" alt="Plano ${n}, ${t}" data-lb="escaleta" loading="lazy" class="${i ? '' : 'on'}" />`).join('')}
              <span class="c-screen-tag">Plano <b data-m-n>01</b></span>
              <span class="c-screen-count"><b data-m-i>1</b> / ${escenas.length}</span>
              <i class="c-safe" aria-hidden="true"></i>
              <button type="button" class="c-screen-nav prev" data-m-step="-1" aria-label="Plano anterior">‹</button>
              <button type="button" class="c-screen-nav next" data-m-step="1" aria-label="Plano siguiente">›</button>
            </div>
            <div class="c-shot" aria-live="polite">
              ${escenas.map(([n, t, d], i) => `<article class="c-shot-info ${i ? '' : 'on'}"${i ? ' aria-hidden="true"' : ''}><span class="c-shot-n" aria-hidden="true">${pad(n)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
            </div>
          </div>
          <div class="c-track">
            <span class="c-track-label" aria-hidden="true">V1</span>
            <div class="c-clips" role="group" aria-label="Planos de la escaleta">
              ${escenas.map(([n, t], i) => `<button type="button" class="c-clip ${i ? '' : 'on'}" style="background-image:url('${I(escenaImg[i])}')" aria-label="Plano ${n}, ${t}" aria-pressed="${i ? 'false' : 'true'}"><span>${pad(n)}</span></button>`).join('')}
              <i class="c-playhead" aria-hidden="true"></i>
            </div>
          </div>
        </div>
      </div>`;

export function initMontage(root) {
  const wrap = $('[data-montage]', root);
  if (!wrap) return;
  const imgs = $$('.c-screen img', wrap);
  const infos = $$('.c-shot-info', wrap);
  const clips = $$('.c-clip', wrap);
  const n = clips.length;
  const tagN = $('[data-m-n]', wrap);
  const tagI = $('[data-m-i]', wrap);
  const pinned = matchMedia('(min-width: 801px)');
  let cur = 0;

  const set = (i) => {
    if (i === cur) return;
    cur = i;
    wrap.style.setProperty('--i', i);
    imgs.forEach((el, k) => el.classList.toggle('on', k === i));
    infos.forEach((el, k) => {
      el.classList.toggle('on', k === i);
      el.toggleAttribute('aria-hidden', k !== i);
    });
    clips.forEach((el, k) => {
      el.classList.toggle('on', k === i);
      el.setAttribute('aria-pressed', String(k === i));
    });
    tagN.textContent = pad(escenas[i][0]);
    tagI.textContent = i + 1;
  };
  wrap.style.setProperty('--i', 0);

  // Mientras está fija, la mesa queda centrada en vertical (sin pegarse bajo la barra superior)
  const edit = $('.c-edit', wrap);
  const nav = $('.nav');
  const center = () => {
    const navH = nav ? nav.offsetHeight : 0;
    const top = Math.max(navH + 16, (innerHeight - edit.offsetHeight) / 2 + navH / 2);
    edit.style.top = `${Math.round(top)}px`;
  };
  new ResizeObserver(center).observe(edit);
  addEventListener('resize', center, { passive: true });

  // Recorrido de scroll de la sección fija (solo en escritorio)
  const range = () => {
    const top = wrap.getBoundingClientRect().top + scrollY;
    return { top, total: wrap.offsetHeight - innerHeight };
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking || !pinned.matches || !wrap.offsetParent) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const { top, total } = range();
      if (total <= 0) return;
      const p = Math.min(Math.max((scrollY - top) / total, 0), 0.9999);
      set(Math.floor(p * n));
    });
  };
  addEventListener('scroll', onScroll, { passive: true });

  // Al pulsar un clip: en escritorio se lleva el scroll a su tramo (así scroll y clip siempre coinciden)
  const go = (i) => {
    if (pinned.matches) {
      const { top, total } = range();
      scrollTo({ top: top + ((i + 0.5) / n) * total, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    set(i);
  };
  clips.forEach((el, k) => el.addEventListener('click', () => go(k)));
  const step = (d) => go(Math.min(Math.max(cur + d, 0), n - 1));
  $$('[data-m-step]', wrap).forEach((b) => b.addEventListener('click', () => step(+b.dataset.mStep)));

  // En móvil, deslizar el dedo sobre el monitor cambia de plano
  const screen = $('.c-screen', wrap);
  let x0 = null;
  screen.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  screen.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Flechas del teclado entre clips
  $('.c-clips', wrap).addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = Math.min(Math.max(cur + d, 0), n - 1);
    go(i);
    clips[i].focus();
  });
}
