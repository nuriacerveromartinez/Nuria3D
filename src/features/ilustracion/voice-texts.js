import { SAMPLE, punct, splitTitle } from '../../shared/voices.js';
import { hero, cast, protagonists, friendsIntro, friends, bookIntro, platesIntro } from './data.js';
import { plates, bookSpeech } from './plates.js';

// Todos los textos que el panel puede locutar, por idioma. `npm run voices` genera un audio por cada uno.
// Debe reflejar lo que lee «Escuchar toda la sección» (títulos y textos visibles) y los botones «Escuchar».
export function voiceTexts() {
  const es = [
    SAMPLE.es,
    hero.titleLines.join(' '), hero.lead,
    cast.title, cast.sub,
    ...protagonists.flatMap((p) => [p.speech, p.key, p.text]),
    friendsIntro.title, friendsIntro.text,
    ...friends.flatMap((f) => [`${f.name}. ${f.look} ${f.text}`, f.name, f.text]),
    bookIntro.title, bookIntro.sub, platesIntro.title, platesIntro.sub,
    ...plates.map((p) => p.speech),
    ...bookSpeech.map((b) => b[0]),
  ];
  const en = [
    SAMPLE.en,
    ...protagonists.map((p) => p.speechEn),
    ...friends.map((f) => f.speechEn),
    ...plates.map((p) => p.speechEn),
    ...bookSpeech.map((b) => b[1]),
  ];
  const parts = es.flatMap((t) => splitTitle(punct(t)));
  return {
    es: [...new Set(parts.filter((x) => !x.en).map((x) => x.text))],
    en: [...new Set([...en.map(punct), ...parts.filter((x) => x.en).map((x) => x.text)])],
  };
}
