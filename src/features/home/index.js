import './home.css';
import { skills } from '../../shared/data/cv.js';
import { hero, works, path } from './data.js';
import { initSlides } from './slides.js';
import { initLiveModel } from './live-model.js';

// Portada: presentación (quién es, qué hace, qué busca) + un modelo 3D girando en vivo + accesos a cada disciplina
const heroSection = () => `
    <section class="home-hero">
      <div class="home-hero-in">
        <div class="home-intro">
          <p class="home-hi">${hero.hi}</p>
          <h1>${hero.name}</h1>
          <p class="home-role">${hero.role}</p>
          <p class="home-pitch">${hero.pitch}</p>
          <div class="home-seek">
            <p class="home-seek-title">${hero.seekTitle}</p>
            <ul>${hero.seek.map((s) => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="cta">
            <a class="btn primary" href="#trabajos">Ver mi trabajo</a>
            <a class="btn ghost" href="#cv">Mi CV</a>
            <a class="btn ghost" href="mailto:nuriacerveromartinez@gmail.com">Contactar</a>
          </div>
        </div>
        <figure class="home-stage" data-live-model="${hero.live.model}">
          <img class="home-stage-poster" src="${hero.live.poster}" alt="" loading="lazy" />
          <canvas role="img" aria-label="Modelo 3D de ${hero.live.title} girando en tiempo real"></canvas>
          <p class="home-stage-status" hidden></p>
          <figcaption>
            <span class="home-live"><i aria-hidden="true"></i>En vivo</span>
            <span><strong>${hero.live.title}</strong> · ${hero.live.game}</span>
            <span class="home-hint">Arrastra para girar</span>
          </figcaption>
        </figure>
      </div>
      <nav class="home-doors" aria-label="Mis disciplinas">
        ${hero.doors.map(([href, title, sub], i) => `<a href="${href}"><span class="home-door-n" aria-hidden="true">0${i + 1}</span><span class="home-door-t">${title}<small>${sub}</small></span><span class="home-door-go" aria-hidden="true">→</span></a>`).join('')}
      </nav>
    </section>`;

const about = () => `
    <section class="section about">
      <div class="about-text">
        <h2>Mi recorrido</h2>
        <p>Animadora y modeladora 3D especializada en <strong>acting de personajes</strong>. He sacado adelante un cortometraje 3D completo y he modelado props de alta fidelidad en prácticas profesionales.</p>
        <ul class="tool-chips">${skills.map((s) => `<li>${s[0]}</li>`).join('')}</ul>
        <a class="btn primary" href="#cv">Ver mi CV completo</a>
      </div>
      <ol class="path">
        ${path.map((p) => `<li><small>${p.when}</small><strong>${p.what}</strong><span>${p.where}</span></li>`).join('')}
      </ol>
    </section>`;

const slides = (list, fit = '') => `
          <div class="work-slides ${fit}" data-slides>
            ${list.map((s) => `<figure class="slide"><img src="${s.image}" alt="" loading="lazy" /><figcaption><strong>${s.title}</strong>${s.game ? `<small>${s.game}</small>` : ''}</figcaption></figure>`).join('')}
            <div class="slide-dots" aria-hidden="true">${list.map(() => '<i></i>').join('')}</div>
          </div>`;

const work = (w) => `
        <a class="work ${w.slides ? 'has-slides' : ''}" href="${w.href}">
          ${w.slides ? slides(w.slides, w.fit) : `<div class="work-imgs n${w.images.length} ${w.fit || ''}">${w.images.map((s) => `<img src="${s}" alt="" loading="lazy" />`).join('')}</div>`}
          <div class="work-text">
            <small>${w.kind}</small>
            <h3>${w.title}</h3>
            <p>${w.text}</p>
            <span class="go">${w.cta} →</span>
          </div>
        </a>`;

const worksSection = () => `
    <section class="section works" id="trabajos">
      <h2>Mis trabajos</h2>
      <p class="section-sub">Un vistazo rápido a cada proyecto. Entra en cualquiera para ver todo el detalle.</p>
      ${works.map(work).join('')}
    </section>`;

const contact = () => `
    <section class="section cta-end">
      <h2>¿Hablamos?</h2>
      <p class="section-sub">Estoy abierta a nuevas oportunidades en animación y modelado 3D.</p>
      <div class="cta">
        <a class="btn primary" href="mailto:nuriacerveromartinez@gmail.com">Email</a>
        <a class="btn ghost" href="#cv">Ver mi CV</a>
      </div>
    </section>`;

export function mountHome(el) {
  el.innerHTML = heroSection() + about() + worksSection() + contact();
  initSlides(el);
  initLiveModel(el);
}
