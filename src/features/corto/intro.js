import { I, escenas, escenaImg, referentes, boards } from './data.js';
import { gallery, playButtons } from './gallery.js';
import { sketchbook } from './sketchbook.js';

const VIMEO = '<a class="btn c-ghost" href="https://vimeo.com/1197758523" target="_blank" rel="noopener">Ver en Vimeo</a>';

export const hero = () => `
  <div class="c-hero">
    <img src="${I('frame-ventana.webp')}" alt="" />
    <video class="bg-video" src="video/TheTasteOfMemories.mp4" muted loop playsinline preload="auto" aria-hidden="true"></video>
    <div class="c-hero-shade"></div>
    <div class="c-glow"></div>
    <div class="c-hero-text">
      <p class="c-eyebrow">Cortometraje de animación 3D · TFG · U-tad 2025-26</p>
      <h1>The Taste of Memories</h1>
      <p class="c-lead">Un abuelo solo en su cocina. Una receta de su madre. Un minuto sin palabras sobre el amor y el legado entre generaciones.</p>
      ${playButtons(VIMEO)}
    </div>
  </div>`;

export const story = () => `
    <section class="c-block c-two">
      <div>
        <h2>La historia</h2>
        <p>La historia gira en torno a una tradición familiar transmitida a través de una receta. Con un tono íntimo y nostálgico, preparar una simple sopa se convierte en una conexión con el pasado.</p>
        <p>Al ser un corto mudo, todo recae en el <strong>acting</strong>, el lenguaje no verbal, la iluminación dramática y una banda sonora de jazz suave. No hay barreras lingüísticas, porque recordar a quienes ya no están es universal.</p>
      </div>
      <dl class="c-facts">
        <div><dt>Duración</dt><dd>1 minuto</dd></div>
        <div><dt>Autora</dt><dd>Nuria Cervero Martínez</dd></div>
        <div><dt>Centro</dt><dd>U-tad · Grado en Animación, Juegos y Entornos Interactivos</dd></div>
        <div><dt>Software</dt><dd>Maya · Substance Painter · Photoshop · After Effects · Premiere</dd></div>
        <div><dt>Personajes</dt><dd>Rigs de ProRigs</dd></div>
        <div><dt>Sonido</dt><dd>Jazz suave sincronizado en Premiere</dd></div>
      </dl>
    </section>`;

const scene = ([n, t, d], i) => `<li class="tl-item ${i % 2 ? 'right' : 'left'}"><span class="tl-dot">${n}</span><div class="tl-card"><img src="${I(escenaImg[i])}" alt="Plano ${n}: ${t}" data-lb="escaleta" loading="lazy" /><div class="tl-body"><small>Plano ${n.padStart(2, '0')}</small><h3>${t}</h3><p>${d}</p></div></div></li>`;

export const storyboard = () => `
    <section class="c-block">
      <h2>Escaleta</h2>
      <p class="c-sub">Siete planos, cada uno con una función narrativa clara.</p>
      <ol class="c-timeline">
        ${escenas.map(scene).join('')}
      </ol>
    </section>

    <section class="c-block">
      <h2>Del boceto al fotograma</h2>
      <p class="c-sub">Storyboard inicial y planificación visual, antes de dar el salto a Maya.</p>
      ${sketchbook(boards)}
    </section>`;

const frame = ([f, t, a, d], i) => `<figure class="frame"><img src="${I(f)}" alt="${t}" loading="lazy" draggable="false" /><span class="fno">${String(i + 1).padStart(2, '0')}</span><figcaption><small>${a}</small><h3>${t}</h3><p>${d}</p></figcaption></figure>`;

export const references = () => `
    <section class="c-block">
      <h2>Referentes</h2>
      <p class="c-sub">Narrativa emocional y estilo de acting, estudiados para condensar emoción en 60 segundos.</p>
      <div class="c-carousel" data-carousel aria-roledescription="carrusel">
        <div class="c-filmstrip">
          <div class="c-track">
            ${referentes.map(frame).join('')}
          </div>
        </div>
        <div class="c-ctrl">
          <button class="c-arrow" data-prev aria-label="Anterior">←</button>
          <div class="c-dots"></div>
          <button class="c-arrow" data-next aria-label="Siguiente">→</button>
        </div>
      </div>
    </section>`;
