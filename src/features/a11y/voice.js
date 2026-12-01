import { clipKey, VOICES, SAMPLE, NO_AUDIO, punct, splitTitle } from '../../shared/voices.js';
import { prefs } from './prefs.js';

// Voces neuronales pregrabadas (public/audio): ligeras y sin cargar ningún modelo en el navegador
const DEFAULT_VOICE = 'es-mujer';
const findVoice = (id) => VOICES.find((v) => v[0] === id);

let aiVoice = null;
let activeBtn = null;
let token = 0;
let audioEl = null;
let audioDone = null;
let voiceSelect = null;

const lang = () => aiVoice?.lang ?? 'es';
const audioUrl = (text, gender, en = false) => {
  const l = en ? 'en' : lang();
  const g = gender || (en ? aiVoice.id.split('-')[1] : '');
  return `${import.meta.env.BASE_URL}audio/${g ? `${l}-${g}` : aiVoice.id}/${clipKey(text)}.mp3`;
};
const textOf = (btn) => (lang() === 'en' ? btn.dataset.speakEn : btn.dataset.speak);

function status(msg) {
  const n = document.getElementById('a11y-status');
  if (n) n.textContent = msg;
}

export function pickVoice() {
  const v = findVoice(prefs.voice) || findVoice(DEFAULT_VOICE);
  aiVoice = { id: v[0], lang: v[2] };
  if (!voiceSelect) return;
  voiceSelect.innerHTML = VOICES.map((x) => `<option value="${x[0]}">${x[1]}</option>`).join('');
  voiceSelect.value = aiVoice.id;
}

export function bindVoiceSelect(select) {
  voiceSelect = select;
  pickVoice();
}

function setActive(btn) {
  if (activeBtn) {
    activeBtn.setAttribute('aria-pressed', 'false');
    activeBtn.classList.remove('speaking', 'loading');
  }
  activeBtn = btn;
  if (btn) {
    btn.setAttribute('aria-pressed', 'true');
    btn.classList.add('speaking');
  }
}

export function stop() {
  token++;
  audioEl?.pause();
  audioEl = null;
  audioDone?.();
  status('');
  setActive(null);
}

const playUrl = (url, rate, onStart) =>
  new Promise((resolve, reject) => {
    audioEl = new Audio(url);
    audioEl.playbackRate = rate;
    audioDone = resolve;
    audioEl.onplaying = onStart;
    audioEl.onended = () => resolve();
    audioEl.onerror = () => reject(new Error('audio'));
    audioEl.play().catch(reject);
  });

// Acepta un texto, o una lista de textos que se reproducen seguidos; cada uno puede ser [texto, género]
// El género ('mujer' u 'hombre') cambia la voz al del personaje, manteniendo el idioma elegido
export async function speak(input, btn = null) {
  const texts = [input].flat().filter(Boolean);
  if (!texts.length) return;
  stop();
  const mine = token;
  const rate = Number(prefs.rate) || 1;
  const own = btn?.dataset.gender;
  setActive(btn);
  btn?.classList.add('loading');
  try {
    for (const item of texts) {
      const [text, gender = own] = [item].flat();
      const parts = lang() === 'es' ? splitTitle(text) : [{ text, en: false }];
      for (const part of parts) {
        await playUrl(audioUrl(part.text, gender, part.en), rate, () => btn?.classList.remove('loading'));
        if (token !== mine) return;
      }
    }
    setActive(null);
  } catch {
    if (token !== mine) return;
    status(NO_AUDIO[lang()]);
    setActive(null);
  }
}

export const speakSample = () => speak(SAMPLE[lang()]);

// Los botones «Escuchar» alternan lectura y parada
export function toggleSpeak(btn) {
  if (btn === activeBtn) stop();
  else speak(textOf(btn), btn);
}

export function readSection() {
  const tab = document.getElementById('tab-ilustracion');
  const en = lang() === 'en';
  const nodes = tab.querySelectorAll(en ? '[data-speak-en]:not(#book-listen)' : 'h1, h2, h3, .il-lead, .il-sub, .il-protagonist-copy > p, .il-friend-copy > p:not(.il-role), .il-friends-heading > p, [data-speak]:not(#book-listen, .il-protagonist-copy [data-speak], .il-friend-copy [data-speak])');
  const texts = [...nodes]
    .map((n) => [(en ? n.dataset.speakEn : n.dataset.speak ?? n.innerText.replace(/\s+/g, ' ')).trim(), n.closest('[data-gender]')?.dataset.gender])
    .filter(([t]) => t)
    .map(([t, g]) => [punct(t), g]);
  speak(texts, null);
}
