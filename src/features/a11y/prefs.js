const KEY = 'nuria-a11y';
const root = document.documentElement;
const defaults = { large: false, contrast: false, calm: matchMedia('(prefers-reduced-motion: reduce)').matches, legible: false, rate: 1 };

export const prefs = { ...defaults };
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch {}

// Letra «sencilla y legible»: Atkinson Hyperlegible, diseñada para personas con baja visión.
// Solo se descarga la primera vez que alguien activa la opción.
const LEGIBLE_FONT = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&display=swap';
function loadLegibleFont() {
  if (document.getElementById('font-legible')) return;
  document.head.append(Object.assign(document.createElement('link'), { id: 'font-legible', rel: 'stylesheet', href: LEGIBLE_FONT }));
}

// Refleja las preferencias en clases de <html> y las guarda
export function applyPrefs() {
  if (prefs.legible) loadLegibleFont();
  root.classList.toggle('a11y-large', prefs.large);
  root.classList.toggle('a11y-contrast', prefs.contrast);
  root.classList.toggle('a11y-calm', prefs.calm);
  root.classList.toggle('a11y-legible', prefs.legible);
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {}
}
