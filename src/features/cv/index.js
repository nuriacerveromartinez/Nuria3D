import './cv.css';
import { formacion, complementaria, experiencia, otras, skills, social, idiomas } from '../../shared/data/cv.js';
import { timeline } from './timeline.js';

const hero = () => `
  <div class="cv-hero">
    <div class="cv-blob a"></div><div class="cv-blob b"></div>
    <div class="cv-hero-in">
      <div class="cv-photo"><img src="img/CV/NuriaCervero.webp" alt="Retrato de Nuria Cervero" /></div>
      <div class="cv-intro">
        <p class="cv-eyebrow">Sobre mí · Currículum</p>
        <h1>Nuria Cervero</h1>
        <p class="cv-role">Modeladora 3D · Orientada a Accesibilidad y Tiflotecnología</p>
        <p class="cv-loc">📍 Zaragoza, Aragón</p>
        <p class="cv-sum">Graduada en Animación y Entornos Interactivos con dominio de la lectoescritura Braille y experiencia en educación especial. Busco aplicar el modelado tridimensional al desarrollo de <strong>maquetas táctiles</strong>, soluciones tiflológicas y entornos digitales accesibles.</p>
        <div class="cta cv-cta">
          <a class="btn primary" href="mailto:nuriacerveromartinez@gmail.com">Email</a>
          <a class="btn ghost" href="https://www.linkedin.com/in/nuria-cervero-martinez-305bb0396" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn ghost" href="https://nuriacervero.artstation.com/" target="_blank" rel="noopener">ArtStation</a>
          <button class="btn ghost" data-print>Guardar como PDF</button>
        </div>
      </div>
    </div>
  </div>`;

const contact = () => `
    <section class="cv-block cv-contact">
      <a href="tel:+34627739984"><small>Teléfono</small>627 73 99 84</a>
      <a href="mailto:nuriacerveromartinez@gmail.com"><small>Correo</small><span class="mail-user">nuriacerveromartinez</span><span class="mail-host">@gmail.com</span></a>
      <a href="https://nuriacervero.artstation.com/" target="_blank" rel="noopener"><small>Portfolio</small>nuriacervero.artstation.com</a>
      <div><small>Disponibilidad</small>Presencial o teletrabajo · Carnet B</div>
    </section>

    <section class="cv-block cv-cols">
      <div>
        <h2>Formación</h2>
        ${timeline(formacion)}
      </div>
      <div>
        <h2>Experiencia laboral</h2>
        ${timeline(experiencia)}
      </div>
    </section>`;

const skillsAndCourses = () => `
    <section class="cv-block">
      <h2>Competencias digitales</h2>
      <ul class="cv-skills">
        ${skills.map(([n, d]) => `<li><strong>${n}</strong><span>${d}</span></li>`).join('')}
      </ul>
    </section>

    <section class="cv-block">
      <h2>Formación complementaria</h2>
      <ul class="cv-courses">
        ${complementaria.map(([y, t, d]) => `<li><span class="y">${y}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
      </ul>
    </section>

    <section class="cv-block">
      <h2>Competencias sociales</h2>
      <div class="cv-social">
        ${social.map(([t, d]) => `<article><h3>${t}</h3><p>${d}</p></article>`).join('')}
      </div>
    </section>`;

const others = () => `
    <section class="cv-block cv-cols">
      <div>
        <h2>Otras experiencias</h2>
        ${timeline(otras.map(([f, t, d]) => [f, t, '', d]))}
      </div>
      <div>
        <h2>Idiomas</h2>
        <ul class="cv-langs">
          ${idiomas.map(([n, l, p]) => `<li><div><strong>${n}</strong><span>${l}</span></div><div class="bar"><i style="--w:${p}%"></i></div></li>`).join('')}
        </ul>
        <h2 class="cv-h2-gap">Eventos</h2>
        <div class="cv-event"><small>2023</small><h3>Feria de Ilustradores de Gelsa</h3><p>Participación en ferias de diseño.</p></div>
      </div>
    </section>

    <section class="cv-block cv-end">
      <h2>¿Hablamos?</h2>
      <p>Si buscas a alguien que una modelado 3D, animación y sensibilidad por la accesibilidad, me encantará conocer tu proyecto.</p>
      <div class="cta">
        <a class="btn primary" href="mailto:nuriacerveromartinez@gmail.com">nuriacerveromartinez@gmail.com</a>
        <a class="btn ghost" href="#corto">Ver mi cortometraje</a>
      </div>
    </section>`;

export function mountCv(root) {
  root.innerHTML = `${hero()}
  <div class="cv-wrap">${contact()}${skillsAndCourses()}${others()}
  </div>`;
}
