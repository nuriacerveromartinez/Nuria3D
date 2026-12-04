import { projects } from '../../shared/data/projects.js';
import { $, $$ } from '../../shared/dom.js';

const items = projects.filter((x) => x.model || x.video);
let viewerPromise = null;
let viewer = null;
let currentId = null;

// El visor 3D (three.js) se descarga solo cuando se abre el primer modelo
function ensureViewer() {
  if (!viewerPromise) {
    const status = $('#viewer-status');
    viewerPromise = import('../../shared/viewer.js').then(async ({ createViewer }) => {
      viewer = await createViewer($('#viewer'), {
        onStatus: (t) => {
          status.textContent = t;
          status.hidden = !t;
        },
        onRenderer: (n) => ($('#renderer-badge').textContent = n),
      });
    });
  }
  return viewerPromise;
}

function highlight(id) {
  const list = $('#model-list');
  $$('#model-list li').forEach((li) => {
    const on = li.dataset.id === id;
    li.classList.toggle('active', on);
    if (on) list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' });
  });
}

export async function selectModel(id) {
  const p = projects.find((x) => x.id === id);
  const box = $('.viewer-box');
  $('#viewer-count').innerHTML = `<b>${String(items.indexOf(p) + 1).padStart(2, '0')}</b> / ${String(items.length).padStart(2, '0')}`;
  currentId = id;
  box.classList.add('swap');
  await new Promise((r) => setTimeout(r, 250));
  highlight(id);
  const video = $('#viewer-video');
  const showVideo = !!p.video;
  $('#viewer-info small').textContent = p.game;
  $('#viewer-info strong').textContent = p.title;
  $('#viewer-info').hidden = false;
  $('.viewer-hint').hidden = showVideo;
  video.hidden = !showVideo;
  $('#viewer').hidden = showVideo;
  $('.viewer-tools').hidden = showVideo;
  $('#renderer-badge').hidden = showVideo;
  box.classList.remove('swap');
  if (showVideo) {
    $('#viewer-status').hidden = true;
    video.src = p.video;
    video.play().catch(() => {});
    return;
  }
  video.pause();
  await ensureViewer();
  await viewer?.load(p.model);
}

export function step(d) {
  const i = items.findIndex((x) => x.id === currentId);
  selectModel(items[(i + d + items.length) % items.length].id);
}

export const setAutoRotate = (on) => viewer?.setAutoRotate(on);
export const resetView = () => viewer?.resetView();
