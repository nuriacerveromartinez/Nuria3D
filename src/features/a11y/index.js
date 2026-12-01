import './a11y.css';
import { applyPrefs } from './prefs.js';
import { pickVoice, toggleSpeak } from './voice.js';
import { initPanel } from './panel.js';

// Volver arriba, en todo el portfolio
function initToTop() {
  const top = document.createElement('button');
  top.type = 'button';
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Volver arriba');
  top.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: document.documentElement.classList.contains('a11y-calm') ? 'auto' : 'smooth' }));
  document.body.append(top);
  const toggle = () => top.classList.toggle('show', scrollY > 600);
  addEventListener('scroll', toggle, { passive: true });
  toggle();
}

// Las imágenes ampliables se pueden usar con teclado
function initKeyboardImages() {
  document.querySelectorAll('img[data-lb]').forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `${img.alt}. Pulsa para ampliar`);
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        img.click();
      }
    });
  });
}

export function mountA11y() {
  applyPrefs();
  pickVoice();
  initToTop();
  initPanel();
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-speak]');
    if (b) toggleSpeak(b);
  });
  initKeyboardImages();
}
