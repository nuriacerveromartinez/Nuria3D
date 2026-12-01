// Genera los audios de las voces (mp3) en public/audio/<voz>/<clave>.mp3 a partir de los textos de src/features/ilustracion
// Uso: npm run voices   (solo crea los que faltan; borra public/audio para regenerarlos todos)
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import { clipKey, VOICES } from '../src/shared/voices.js';
import { voiceTexts } from '../src/features/ilustracion/voice-texts.js';

// La voz española lee «ll» como «y/ll»; así se pronuncia «Isabela», como en inglés. Solo afecta al audio, no al texto.
const pronounce = (t) => t.replace(/Isabella/g, 'Isabela');

const texts = voiceTexts();
let done = 0;
let made = 0;
for (const [id, , lang, voiceName] of VOICES) {
  const dir = `public/audio/${id}`;
  mkdirSync(dir, { recursive: true });
  for (const text of texts[lang]) {
    const file = `${dir}/${clipKey(text)}.mp3`;
    done++;
    if (existsSync(file)) continue;
    const tmp = `scripts/.tmp-${id}`;
    mkdirSync(tmp, { recursive: true });
    const tts = new MsEdgeTTS();
    await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioFilePath } = await tts.toFile(tmp, lang === 'es' ? pronounce(text) : text);
    renameSync(audioFilePath, file);
    made++;
    console.log(`${id} ${done}: ${text.slice(0, 40)}`);
  }
}
for (const [id] of VOICES) {
  try {
    rmSync(`scripts/.tmp-${id}`, { recursive: true, force: true });
  } catch {}
}
console.log(`Listo: ${made} nuevos, ${done} en total`);
