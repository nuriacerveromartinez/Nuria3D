// Protege las imágenes y modelos 3D que se publican.
//   originales/img/**     → public/img/**.webp  WebP calidad 92 (sin pérdida apreciable) + marca de agua ligera en la esquina
//                                             + metadatos EXIF/XMP de autoría y prohibición de IA
//   originales/models/**  → public/models/**  campo `asset.copyright` y `extras.rights` del glTF (sin recomprimir la geometría)
// Las imágenes de OTRAS autorías (referencias, archivos `ref-*`) se copian sin marca ni metadatos: no se puede atribuir su autoría.
// Los originales (sin marca) nunca se publican. Uso: npm run protect   (regenera todo; se puede repetir sin acumular marcas)
import sharp from 'sharp';
import { readdir, mkdir, copyFile, stat, readFile, writeFile, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname, extname, relative, basename } from 'node:path';
import { AUTHOR, WATERMARK, COPYRIGHT, USAGE, USAGE_EN, EXIF, DATA_MINING, SITE } from './rights.mjs';

const SRC = 'originales';
const OUT = 'public';
const STILL = new Set(['.jpg', '.jpeg', '.png', '.webp']);
// Obra ajena (fotogramas de referentes, etc.): nunca se marca como de Nuria
const THIRD_PARTY = /^ref-/;
// WebP: a calidad 92 la diferencia con el original no se aprecia (PSNR ≥ 43 dB en las pruebas) y pesa ~10 veces menos que el PNG
const WEBP = { quality: 92, smartSubsample: true, alphaQuality: 100, effort: 5 };
// Tamaño máximo publicado (lado largo). Protege frente a la impresión no autorizada:
// 1500 px a calidad de imprenta (300 ppp) son solo ~12,7 cm. Las imágenes más pequeñas no se amplían.
const MAX_PX = 1500;
// Ruta publicada: las imágenes fijas propias salen siempre como .webp; lo demás conserva su extensión
const outPath = (src) => {
  const rel = relative(SRC, src);
  const ext = extname(src).toLowerCase();
  return join(OUT, STILL.has(ext) && !THIRD_PARTY.test(basename(src)) ? rel.slice(0, -extname(rel).length) + '.webp' : rel);
};

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const XMP = `<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
    xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
    xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/"
    xmpRights:Marked="True"
    xmpRights:WebStatement="${SITE}"
    photoshop:Credit="${xml(AUTHOR)}"
    photoshop:Source="${xml(AUTHOR)}"
    plus:DataMining="${DATA_MINING}">
   <dc:creator><rdf:Seq><rdf:li>${xml(AUTHOR)}</rdf:li></rdf:Seq></dc:creator>
   <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${xml(COPYRIGHT)}</rdf:li></rdf:Alt></dc:rights>
   <xmpRights:Owner><rdf:Bag><rdf:li>${xml(AUTHOR)}</rdf:li></rdf:Bag></xmpRights:Owner>
   <xmpRights:UsageTerms><rdf:Alt>
    <rdf:li xml:lang="x-default">${xml(USAGE)}</rdf:li>
    <rdf:li xml:lang="es">${xml(USAGE)}</rdf:li>
    <rdf:li xml:lang="en">${xml(USAGE_EN)}</rdf:li>
   </rdf:Alt></xmpRights:UsageTerms>
   <plus:OtherConstraints><rdf:Alt><rdf:li xml:lang="x-default">${xml(USAGE_EN)}</rdf:li></rdf:Alt></plus:OtherConstraints>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>`;

// Marca de agua: texto pequeño en la esquina inferior derecha, casi transparente (se nota solo si se busca)
function watermark(w, h) {
  const size = Math.max(11, Math.round(Math.min(w, h) * 0.022));
  const pad = Math.round(size * 0.9);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <text x="${w - pad}" y="${h - pad}" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="${size}"
    fill="#ffffff" fill-opacity="0.24" stroke="#000000" stroke-opacity="0.10" stroke-width="${(size / 28).toFixed(2)}">${xml(WATERMARK)}</text>
</svg>`);
}

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

async function protectImage(src, dst) {
  const ext = extname(src).toLowerCase();
  if (THIRD_PARTY.test(basename(src))) {
    await copyFile(src, dst);
    return 'ajena';
  }
  if (!STILL.has(ext)) {
    // GIF animados y vídeos: se copian tal cual (ver AGENTS.md)
    await copyFile(src, dst);
    return 'copiado';
  }
  // 1) reducir (sin pérdida intermedia: píxeles en bruto)  2) marca de agua proporcional al tamaño final
  const { data, info } = await sharp(src, { autoOrient: true })
    .resize({ width: MAX_PX, height: MAX_PX, fit: 'inside', withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels } = info;
  let img = sharp(data, { raw: { width: w, height: h, channels } }).composite([{ input: watermark(w, h), top: 0, left: 0 }]);
  await img.webp(WEBP).withExif({ IFD0: EXIF }).withXmp(XMP).toFile(dst);
  return 'marcado';
}

// Borra de public/img lo que se va a regenerar (incluidos los PNG/JPG de versiones anteriores).
// Lo que no tenga original en originales/ NO se borra: se avisa para no perder nada.
async function cleanImages() {
  const expected = new Set();
  for await (const src of walk(join(SRC, 'img'))) expected.add(outPath(src));
  const stems = new Set([...expected].map((p) => p.slice(0, -extname(p).length)));
  if (!existsSync(join(OUT, 'img'))) return;
  for await (const p of walk(join(OUT, 'img'))) {
    if (expected.has(p) || stems.has(p.slice(0, -extname(p).length))) await unlink(p);
  }
}

async function protectImages() {
  let n = 0;
  await cleanImages();
  for await (const src of walk(join(SRC, 'img'))) {
    const dst = outPath(src);
    await mkdir(dirname(dst), { recursive: true });
    const what = await protectImage(src, dst);
    const kb = ((await stat(dst)).size / 1024).toFixed(0);
    console.log(`${what.padEnd(8)} ${dst} (${kb} KB)`);
    n++;
  }
  return n;
}

// Reescribe solo el bloque JSON del .glb: la geometría (comprimida con meshopt) queda intacta
function patchGlb(buf) {
  if (buf.readUInt32LE(0) !== 0x46546c67) throw new Error('no es un GLB');
  const jsonLen = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
  const rest = buf.subarray(20 + jsonLen);
  json.asset.copyright = `${COPYRIGHT} ${USAGE_EN}`;
  json.asset.extras = { ...(json.asset.extras || {}), author: AUTHOR, rights: USAGE, dataMining: DATA_MINING };
  let text = Buffer.from(JSON.stringify(json), 'utf8');
  const pad = (4 - (text.length % 4)) % 4;
  text = Buffer.concat([text, Buffer.alloc(pad, 0x20)]);
  const head = Buffer.alloc(20);
  head.writeUInt32LE(0x46546c67, 0);
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(20 + text.length + rest.length, 8);
  head.writeUInt32LE(text.length, 12);
  head.writeUInt32LE(0x4e4f534a, 16);
  return Buffer.concat([head, text, rest]);
}

async function protectModels() {
  let n = 0;
  for await (const src of walk(join(SRC, 'models'))) {
    if (extname(src).toLowerCase() !== '.glb') continue;
    const dst = join(OUT, relative(SRC, src));
    await mkdir(dirname(dst), { recursive: true });
    await writeFile(dst, patchGlb(await readFile(src)));
    console.log(`modelo   ${dst} (${((await stat(dst)).size / 1024).toFixed(0)} KB)`);
    n++;
  }
  return n;
}

// Avisa de imágenes publicadas que no salen de originales/ (se habrían añadido sin proteger)
async function checkStray() {
  for (const kind of ['img', 'models']) {
    for await (const p of walk(join(OUT, kind))) {
      const rel = relative(OUT, p);
      const stem = join(SRC, rel.slice(0, -extname(rel).length));
      const hasSource = existsSync(join(SRC, rel)) || [...STILL].some((e) => existsSync(stem + e));
      if (!hasSource) console.warn(`⚠ Sin original protegido: ${p} → muévelo a ${SRC}/${relative(OUT, p)}`);
    }
  }
}

// Imagen de vista previa al compartir el enlace (og:image). Va en JPG (lo entienden todas las redes y apps de
// mensajería) y en la raíz, fuera de /img/, porque robots.txt bloquea /img/ y los lectores de enlaces no la verían.
// 1200×630 es el tamaño estándar; lleva la misma marca y metadatos que el resto.
const SHARE = {
  src: join(SRC, 'img/libro-ilustrado/Portada-principal.png'),
  crop: { left: 390, top: 640, width: 3300, height: 1733 }, // los cinco niños de la portada del libro
  dst: join(OUT, 'compartir.jpg'),
};
async function protectShare() {
  const [w, h] = [1200, 630];
  await sharp(SHARE.src)
    .extract(SHARE.crop)
    .resize(w, h, { fit: 'cover' })
    .composite([{ input: watermark(w, h), top: 0, left: 0 }])
    .jpeg({ quality: 85, mozjpeg: true })
    .withExif({ IFD0: EXIF })
    .withXmp(XMP)
    .toFile(SHARE.dst);
  console.log(`compartir ${SHARE.dst} (${((await stat(SHARE.dst)).size / 1024).toFixed(0)} KB)`);
}

// Favicon: el pajarito del libro (originales/img/Pipo.png). Sin marca de agua (a 32 px no se vería), pero con metadatos.
// El maestro tiene fondo blanco: se vuelve transparente solo el blanco conectado con el borde
// (relleno por inundación), así el brillo blanco del ojo se conserva.
const ICON_SRC = join(SRC, 'img/Pipo.png');
const ICONS = [
  { file: 'favicon-32.png', size: 32 },
  { file: 'favicon-48.png', size: 48 }, // Google pide múltiplos de 48 px para mostrarlo en los resultados
  { file: 'favicon-192.png', size: 192 },
  { file: 'apple-touch-icon.png', size: 180, bg: '#ffffff', pad: 0.12 }, // iOS rellena la transparencia de negro
];
async function transparentBird() {
  const { data, info } = await sharp(ICON_SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const white = (i) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) > 225;
  const seen = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (seen[i] || !white(i)) continue;
    seen[i] = 1;
    data[i * 4 + 3] = 0;
    const x = i % w;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (i >= w) stack.push(i - w);
    if (i < w * (h - 1)) stack.push(i + w);
  }
  // Recorta el margen sobrante para que el pájaro llene el icono
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim().png().toBuffer();
}
async function protectIcons() {
  if (!existsSync(ICON_SRC)) return;
  const bird = await transparentBird();
  for (const { file, size, bg, pad = 0.04 } of ICONS) {
    const inner = Math.round(size * (1 - pad * 2));
    const art = await sharp(bird).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
    const dst = join(OUT, file);
    await sharp({ create: { width: size, height: size, channels: 4, background: bg || { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: art, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .withExif({ IFD0: EXIF })
      .withXmp(XMP)
      .toFile(dst);
    console.log(`icono    ${dst} (${((await stat(dst)).size / 1024).toFixed(1)} KB)`);
  }
  // favicon.ico en la raíz: muchos rastreadores lo piden ahí aunque no esté enlazado.
  // Un .ico puede contener PNG tal cual: cabecera de 6 bytes + entrada de 16 + el PNG de 48 px
  const png = await readFile(join(OUT, 'favicon-48.png'));
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6); head.writeUInt8(48, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  await writeFile(join(OUT, 'favicon.ico'), Buffer.concat([head, png]));
  console.log(`icono    ${join(OUT, 'favicon.ico')}`);
}

const imgs = await protectImages();
await protectShare();
await protectIcons();
const models = await protectModels();
await checkStray();
console.log(`Listo: ${imgs} imágenes y ${models} modelos protegidos.`);
