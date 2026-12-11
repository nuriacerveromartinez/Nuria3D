import './corto.css';
import './carousel.css';
import { hero, story, storyboard, references } from './intro.js';
import { production, light, wrapUp } from './process.js';
import './sketchbook.css';
import { initCarousel } from './carousel.js';
import { initSketchbook } from './sketchbook.js';
import { initMontage } from './montage.js';
import { act, actNav, initActs } from './acts.js';
import { actos } from './data.js';

// La pestaña se cuenta como una película: sinopsis y tres actos (preproducción, producción y postproducción)
export function mountCorto(root) {
  const [i, ii, iii] = actos;
  root.innerHTML = `${hero()}
  <div class="c-wrap">${story()}</div>
  ${act(i, storyboard() + references())}
  ${act(ii, production() + light())}
  ${act(iii, wrapUp())}
  ${actNav()}`;
  initCarousel();
  initSketchbook(root);
  initMontage(root);
  initActs(root);
}
