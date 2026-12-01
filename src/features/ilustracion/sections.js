import { listenBtn, blockTitle, ctaButton } from '../../shared/components.js';
import { IMG, hero, bookIntro, platesIntro } from './data.js';
import { plates } from './plates.js';
import { bookHtml } from './book-html.js';

export const heroSection = () => `
      <header class="il-hero c-hero" data-mood="hero">
        <img class="il-hero-cover" src="${IMG}${hero.cover}" alt="${hero.alt}" fetchpriority="high" />
        <div class="il-hero-shade"></div>
        <div class="il-hero-text c-hero-text">
          <p class="il-eyebrow">${hero.eyebrow}</p>
          <h1 lang="en">${hero.titleLines.join('<br />')}</h1>
          <p class="il-lead">${hero.lead}</p>
          <div class="cta">
            ${ctaButton('il-btn', 'Conoce a los personajes', 'il-personajes')}
            ${ctaButton('il-ghost', 'Ver ilustraciones', 'il-ilustraciones')}
          </div>
        </div>
      </header>`;

export const bookSection = () => `
        <section class="il-block il-book-section" id="il-libro" data-mood="libro">
          ${blockTitle(bookIntro.title, bookIntro.sub)}
          ${bookHtml()}
          <div class="book-ctrl">
            <button class="nav-arrow-s" id="book-prev" aria-label="Página anterior">‹</button>
            <span id="book-pos" aria-live="polite"></span>
            <button class="nav-arrow-s" id="book-next" aria-label="Página siguiente">›</button>
            ${listenBtn('', 'Escuchar página', 'book-listen')}
          </div>
        </section>`;

const plate = (p, i) => `
                  <figure class="il-art-figure ${i === 0 ? 'il-art-feature' : ''}">
                    <img src="${IMG}${p.image}" alt="${p.caption}" data-lb="il-ilustraciones" loading="lazy" decoding="async" />
                    <figcaption>${p.caption}</figcaption>
                    ${listenBtn(p.speech, undefined, '', p.speechEn)}
                  </figure>`;

export const platesSection = () => `
        <section class="il-block" id="il-ilustraciones" data-mood="ilustraciones">
          ${blockTitle(platesIntro.title, platesIntro.sub)}
          <div class="il-art-grid">
            ${plates.map(plate).join('')}
          </div>
        </section>`;
