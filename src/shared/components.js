// Piezas de interfaz reutilizables: cada función devuelve un fragmento de HTML
const esc = (s) => s.replace(/"/g, '&quot;');

const SPEAKER = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

export const listenBtn = (text, label = 'Escuchar descripción', id = '', en = '', gender = '') =>
  `<button class="il-listen" type="button" ${id ? `id="${id}"` : ''} data-speak="${esc(text)}" data-speak-en="${esc(en)}" ${gender ? `data-gender="${gender}"` : ''} aria-pressed="false">${SPEAKER}<span>${label}</span></button>`;

export const sectionHeading = ({ eyebrow, title, sub }) => `
          <div class="il-section-heading">
            <p class="il-eyebrow">${eyebrow}</p>
            <h2>${title}</h2>
            <p class="il-sub">${sub}</p>
          </div>`;

export const blockTitle = (title, sub) => `
          <h2>${title}</h2>
          <p class="il-sub">${sub}</p>`;

export const ctaButton = (cls, label, target) => `<button class="btn ${cls}" type="button" data-scroll-to="${target}">${label}</button>`;
