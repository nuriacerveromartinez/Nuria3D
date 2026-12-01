import './styles/base.css';
import { startRouter } from './core/router.js';
import { initLightbox } from './core/lightbox.js';
import { initFilm } from './core/film.js';
import { initReveals } from './core/reveal.js';
import { initScrollEffects } from './core/scroll.js';
import { initProtection } from './core/protect.js';
import { mountHome } from './features/home/index.js';
import { mountMi3d } from './features/mi-3d/index.js';
import { mountCorto } from './features/corto/index.js';
import { mountCv } from './features/cv/index.js';
import { mountIlustracion } from './features/ilustracion/index.js';
import { mountA11y } from './features/a11y/index.js';

const $ = (s) => document.querySelector(s);

mountHome($('#home-body'));
mountCorto($('#tab-corto'));
mountCv($('#tab-cv'));
mountIlustracion($('#tab-ilustracion'));
mountA11y();
initLightbox();
initFilm();
mountMi3d();
startRouter();
initReveals();
initScrollEffects();
initProtection();
