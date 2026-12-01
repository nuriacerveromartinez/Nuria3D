import { listenBtn, sectionHeading } from '../../shared/components.js';
import { IMG, cast, protagonists, friendsIntro, friends } from './data.js';

const protagonistCard = (p) => `
              <div class="il-duo-card il-duo-${p.key.toLowerCase()}" data-gender="${p.voice}" style="--s:${p.scale}">
                <div class="il-protagonist-visual">
                  <img src="${IMG}personajes/${p.image}" alt="${p.alt}" data-lb="il-personajes" loading="lazy" decoding="async" />
                </div>
                <div class="il-protagonist-copy">
                  <h3>${p.key}</h3>
                  <p>${p.text}</p>
                  ${listenBtn(p.speech, undefined, '', p.speechEn, p.voice)}
                  ${p.link ? '<button class="il-text-link" type="button" data-scroll-to="il-ilustraciones" aria-controls="il-ilustraciones">Ver diseño completo <span aria-hidden="true">↗</span></button>' : ''}
                </div>
              </div>`;

const friendCard = (f, index) => `
              <article class="il-friend-card" data-gender="${f.voice}" style="--s:${f.scale}">
                <figure class="il-friend-visual">
                  <img src="${IMG}${f.image}" alt="${f.alt}" data-lb="il-personajes" loading="lazy" decoding="async" />
                </figure>
                <div class="il-friend-copy">
                  <p class="il-role">0${index + 2} <i>/</i> ${f.name}</p>
                  <h3>${f.name}</h3>
                  <p>${f.text}</p>
                  ${listenBtn(`${f.name}. ${f.look} ${f.text}`, undefined, '', f.speechEn, f.voice)}
                </div>
              </article>`;

export const charactersSection = () => `
        <section class="il-block il-character-section" id="il-personajes" data-mood="personajes">
          ${sectionHeading(cast)}
          <article class="il-protagonist il-duo">
            <span class="il-character-index">01 <i>/</i> PROTAGONISTAS</span>
            ${protagonists.map(protagonistCard).join('')}
          </article>
          <div class="il-friends-heading">
            <div>
              <p class="il-eyebrow">${friendsIntro.eyebrow}</p>
              <h3>${friendsIntro.title}</h3>
            </div>
            <p>${friendsIntro.text}</p>
          </div>
          <div class="il-friend-grid">
            ${friends.map(friendCard).join('')}
          </div>
        </section>`;
