// Clave estable de cada locución: la usan el generador de audios y el navegador
export function clipKey(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36) + text.length.toString(36);
}

// Voces neuronales: [id, nombre visible, idioma, voz de Microsoft Edge]
export const VOICES = [
  ['es-mujer', 'Español · Elvira (mujer)', 'es', 'es-ES-ElviraNeural'],
  ['es-hombre', 'Español · Álvaro (hombre)', 'es', 'es-ES-AlvaroNeural'],
  ['en-mujer', 'English · Aria (woman)', 'en', 'en-US-AriaNeural'],
  ['en-hombre', 'English · Guy (man)', 'en', 'en-US-GuyNeural'],
];

export const SAMPLE = { es: 'Esta es la voz seleccionada.', en: 'This is the selected voice.' };
export const NO_AUDIO = { es: 'Este texto aún no tiene audio grabado.', en: 'This text has no recorded audio yet.' };

// Cada fragmento termina en puntuación para que la locución respire
export const punct = (t) => (/[.!?:]$/.test(t) ? t : `${t}.`);

// El título del libro está en inglés: dentro de un texto en español se locuta aparte con una voz inglesa
export const BOOK_TITLE = 'More Than Meets the Eye';
export function splitTitle(text) {
  const parts = text.split(BOOK_TITLE);
  const out = [];
  parts.forEach((s, i) => {
    const t = s.replace(/^[\s.,:;]+|\s+$/g, '');
    if (t) out.push({ text: punct(t), en: false });
    if (i < parts.length - 1) out.push({ text: punct(BOOK_TITLE), en: true });
  });
  return out;
}
