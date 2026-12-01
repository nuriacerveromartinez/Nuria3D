import { leaves } from './plates.js';

export const SEGMENTS = 1; // una sola superficie por hoja para evitar filtraciones en el pliegue
const cnt = () => SEGMENTS;

const face = (f, cls, num) =>
  f.cover
    ? `<div class="face ${cls} cover ${f.end ? 'end' : ''}">${f.image ? `<img class="cover-art" src="${f.image}" alt="Portada del libro ilustrado More Than Meets the Eye">` : f.end ? '' : '<small>Libro ilustrado</small><h3>Ilustración</h3><span>Próximamente</span>'}<i class="shade"></i></div>`
    : `<div class="face ${cls} page">${f.spread ? `<span class="spread-art spread-${f.spread.side}" style="background-image:url('${f.spread.image}')"></span>` : f.html || ''}<em>${num}</em><i class="shade"></i></div>`;

// Cada hoja recorta sus dos caras sobre una única superficie continua
const seg = (l, i, k) => `
  <div class="seg" style="--k:${k}">
    <div class="clip f"><div class="inner" style="left:calc(var(--sw) * ${-k})">${face(l.front, 'front', i * 2)}</div></div>
    <div class="clip b"><div class="inner" style="left:calc(var(--sw) * ${-(cnt(i) - 1 - k)} - var(--ov))">${face(l.back, 'back', i * 2 + 1)}</div></div>
    ${k < cnt(i) - 1 ? seg(l, i, k + 1) : ''}
  </div>`;

const leaf = (l, i) => `
                <div class="leaf" data-i="${i}" aria-hidden="true" style="--sw:calc(var(--pw) / ${cnt(i)});--ov:${cnt(i) === 1 ? 0 : 1.2}px">
                  ${seg(l, i, 0)}
                </div>`;

export const bookHtml = () => `
          <div class="book-wrap" id="book-wrap">
            <div class="book-ground"></div>
            <div class="book" id="book">
              <i class="block block-l"></i><i class="block block-r"></i>
              ${leaves.map(leaf).join('')}
            </div>
          </div>`;
