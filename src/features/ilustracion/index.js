import './book.css';
import './ilustracion.css';
import { heroSection, bookSection, platesSection } from './sections.js';
import { charactersSection } from './characters.js';
import { initEffects } from './effects.js';
import { initBook } from './book-3d.js';
import { initWhy } from './why.js';

export function mountIlustracion(el) {
  el.innerHTML = `
    <div class="ilustracion-page">${heroSection()}

      <div class="il-wrap">${charactersSection()}
${bookSection()}
${platesSection()}
      </div>
    </div>`;
  initEffects(el);
  initBook(el);
  initWhy();
}
