import { I } from './data.js';

export const gallery = (group, items, cls = '') =>
  `<div class="c-gallery ${cls}">${items
    .map(([f, cap]) => `<figure><img src="${I(f)}" alt="${cap}" data-lb="${group}" loading="lazy" /><figcaption>${cap}</figcaption></figure>`)
    .join('')}</div>`;

export const playButtons = (extra) => `
      <div class="cta">
        <button class="btn c-btn" data-play>▶ Ver el corto</button>
        ${extra}
      </div>`;
