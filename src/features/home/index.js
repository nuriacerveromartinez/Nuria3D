import './home.css';
import { skills } from '../../shared/data/cv.js';
import { works, path } from './data.js';
import { initSlides } from './slides.js';

const about = () => `
    <section class="section about">
      <div class="about-text">
        <h2>Hola, soy Nuria</h2>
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
    <section class="section works">
      <h2>Mis trabajos</h2>
      <p class="section-sub">Un vistazo rápido: entra en cada uno para ver todo el detalle.</p>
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
  el.innerHTML = about() + worksSection() + contact();
  initSlides(el);
}
