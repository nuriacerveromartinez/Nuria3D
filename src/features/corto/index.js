import './corto.css';
import './carousel.css';
import { hero, story, storyboard, references } from './intro.js';
import { production, light, wrapUp } from './process.js';
import './sketchbook.css';
import { initCarousel } from './carousel.js';
import { initSketchbook } from './sketchbook.js';

export function mountCorto(root) {
  root.innerHTML = `${hero()}
  <div class="c-wrap">${story()}${storyboard()}${references()}${production()}${light()}${wrapUp()}
  </div>`;
  initCarousel();
  initSketchbook(root);
}
