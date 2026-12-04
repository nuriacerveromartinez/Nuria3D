import { prefs, applyPrefs } from './prefs.js';
import { pickVoice, bindVoiceSelect, speakSample, readSection, stop } from './voice.js';

const ICON = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="6.6" r="1.7" fill="currentColor"/><path d="M6 9.4c2 .7 4 1 6 1s4-.3 6-1M12 10.4v3.4m0 0-2.6 5.2m2.6-5.2 2.6 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const PANEL_HTML = `
    <h2>Accesibilidad</h2>
    <label><input type="checkbox" data-opt="large"> Texto más grande</label>
    <label><input type="checkbox" data-opt="contrast"> Alto contraste</label>
    <label><input type="checkbox" data-opt="legible"> Letra sencilla y legible</label>
    <label><input type="checkbox" data-opt="calm"> Sin animaciones</label>
    <hr />
    <p class="a11y-note">Para oír los textos, pulsa «Escuchar» junto a cada imagen o página del libro.</p>
    <label class="a11y-field">Voz <select data-opt="voice" aria-label="Voz"></select></label>
    <label>Velocidad de la voz
      <select data-opt="rate"><option value="0.8">Lenta</option><option value="1">Normal</option><option value="1.25">Rápida</option></select></label>
    <p class="a11y-note" id="a11y-status" role="status"></p>
    <div class="a11y-row"><button type="button" data-a11y="read">Escuchar toda la sección</button><button type="button" data-a11y="stop">Detener</button></div>`;

function createFab() {
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'a11y-fab';
  fab.setAttribute('aria-label', 'Opciones de accesibilidad');
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'a11y-panel');
  fab.innerHTML = ICON;
  return fab;
}

function createPanel() {
  const panel = document.createElement('section');
  panel.id = 'a11y-panel';
  panel.className = 'a11y-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Opciones de accesibilidad');
  panel.hidden = true;
  panel.innerHTML = PANEL_HTML;
  return panel;
}

export function initPanel() {
  const fab = createFab();
  const panel = createPanel();
  document.body.append(fab, panel);
  panel.querySelectorAll('input[data-opt]').forEach((i) => (i.checked = !!prefs[i.dataset.opt]));
  const rate = panel.querySelector('select[data-opt="rate"]');
  if (rate) rate.value = String(prefs.rate);
  bindVoiceSelect(panel.querySelector('select[data-opt="voice"]'));

  const setOpen = (open) => {
    panel.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    if (open) panel.querySelector('input, select, button')?.focus();
  };
  fab.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('change', (e) => {
    const k = e.target.dataset.opt;
    if (!k) return;
    prefs[k] = e.target.type === 'checkbox' ? e.target.checked : k === 'voice' ? e.target.value : Number(e.target.value);
    if (k === 'voice') {
      pickVoice();
      speakSample();
    }
    applyPrefs();
  });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a11y]');
    if (!b) return;
    if (b.dataset.a11y === 'read') readSection();
    else stop();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      fab.focus();
    }
  });

  // El panel y la voz solo pertenecen a la pestaña Ilustración
  const sync = () => {
    const on = document.body.classList.contains('theme-ilustracion');
    fab.hidden = !on;
    if (!on) {
      panel.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      stop();
    }
  };
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  sync();
}
