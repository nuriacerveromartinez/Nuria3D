import './cv.css';
import { perfil, contacto, formacion, complementaria, experiencia, otras, eventos, skills, social, idiomas } from '../../shared/data/cv.js';
import { timeline } from './timeline.js';

// Ritmo de la página: hero + franja de contacto (azul) → líneas de tiempo (claro) → banda de competencias (oscuro)
// → cursos, idiomas y contacto (claro). Pocas cajas: la estructura la dan la tipografía, las líneas y el espacio.

const hero = () => `
  <div class="cv-hero">
    <div class="cv-blob a"></div><div class="cv-blob b"></div>
    <div class="cv-hero-in">
      <div class="cv-photo"><img src="img/CV/NuriaCervero.webp" alt="Retrato de Nuria Cervero" /></div>
      <div class="cv-intro">
        <p class="cv-eyebrow">Sobre mí · Currículum</p>
        <h1>Nuria Cervero</h1>
        <p class="cv-role">${perfil.rol}</p>
        <p class="cv-focus">${perfil.enfoque}</p>
        <p class="cv-loc">📍 ${perfil.lugar}</p>
        <p class="cv-sum">${perfil.resumen}</p>
        <div class="cta cv-cta">
          <a class="btn primary" href="mailto:nuriacerveromartinez@gmail.com">Email</a>
          <a class="btn ghost" href="https://www.linkedin.com/in/nuria-cervero-martinez-305bb0396" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn ghost" href="https://nuriacervero.artstation.com/" target="_blank" rel="noopener">ArtStation</a>
          <a class="btn ghost" href="CV-Nuria-Cervero.pdf" download="CV-Nuria-Cervero.pdf">Descargar CV (PDF)</a>
        </div>
      </div>
    </div>
  </div>`;

// Franja de contacto: continúa el hero, datos en columnas separadas por líneas finas
const contactStrip = () => `
  <section class="cv-contact" aria-label="Contacto">
    <div class="cv-contact-in">
      ${contacto
        .map(([label, raw, href]) => {
          const ext = href?.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
          // Si el correo no cabe, que salte antes de la @ y no a mitad de palabra
          const value = raw.replace('@', '<wbr>@');
          return href ? `<a href="${href}"${ext}><small>${label}</small><span>${value}</span></a>` : `<div><small>${label}</small><span>${value}</span></div>`;
        })
        .join('')}
    </div>
  </section>`;

const trajectory = () => `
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

// Banda oscura a todo el ancho con la malla del visor 3D de fondo
const band = () => `
  <section class="cv-band">
    <div class="cv-band-in">
      <div class="cv-band-part">
        <h2>Competencias digitales</h2>
        <ul class="cv-tools">
          ${skills.map(([n, d]) => `<li><strong>${n}</strong><span>${d}</span></li>`).join('')}
        </ul>
      </div>
      <div class="cv-band-part">
        <h2>Competencias sociales</h2>
        <ol class="cv-traits">
          ${social.map(([t, d], i) => `<li><span class="cv-trait-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
        </ol>
      </div>
    </div>
  </section>`;

// Lista tipo tabla: año · título · detalle, separados por líneas finas
const rows = (list) => `
        <ul class="cv-rows">
          ${list.map(([y, t, d]) => `<li><span class="y">${y}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
        </ul>`;

const rest = () => `
    <section class="cv-block">
      <h2>Formación complementaria</h2>
      ${rows(complementaria)}
    </section>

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
        ${rows(eventos)}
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
  root.innerHTML = `${hero()}${contactStrip()}
  <div class="cv-wrap">${trajectory()}</div>
  ${band()}
  <div class="cv-wrap">${rest()}</div>`;
}
