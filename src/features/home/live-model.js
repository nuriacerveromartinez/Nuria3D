import { $, reduceMotion, isCalm } from '../../shared/dom.js';

// Modelo 3D en vivo de la portada. three.js no va en el bundle inicial: se descarga con import()
// cuando el visor está a la vista y el navegador queda libre (primero se ve la imagen fija).
// El render se detiene cuando no se ve: fuera de pantalla, en otra pestaña de la web o con el navegador oculto.
export function initLiveModel(root) {
  const stage = $('[data-live-model]', root);
  if (!stage) return;
  const canvas = $('canvas', stage);
  const status = $('.home-stage-status', stage);
  let viewer = null;
  let started = false;
  let visible = false;
  let onTab = !$('#tab-inicio')?.hidden;

  // Si no se puede mostrar el 3D, se enseña la imagen fija del modelo en su lugar
  const fail = () => {
    status.hidden = true;
    stage.classList.add('failed');
  };

  const sync = () => {
    if (!viewer) return;
    if (visible && onTab && !document.hidden) viewer.play();
    else viewer.pause();
  };

  async function start() {
    try {
      const { createViewer } = await import('../../shared/viewer.js');
      // Con ratón se puede girar; en táctil solo gira solo, para no bloquear el scroll
      const interactive = matchMedia('(pointer: fine)').matches;
      stage.classList.toggle('interactive', interactive);
      viewer = await createViewer(canvas, {
        interactive,
        onStatus: (t) => {
          status.textContent = t;
          status.hidden = !t;
        },
      });
      if (reduceMotion || isCalm()) viewer.setAutoRotate(false);
      if (await viewer.load(stage.dataset.liveModel)) stage.classList.add('ready');
      else fail();
      sync();
    } catch (e) {
      // Sin WebGPU ni WebGL: se queda la imagen fija
      console.error(e);
      fail();
    }
  }

  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !started) {
      started = true; // antes de esperar: el observador puede saltar dos veces
      idle(start);
    }
    sync();
  }, { rootMargin: '200px 0px' }).observe(stage);

  document.addEventListener('tabchange', (e) => {
    onTab = e.detail.tab === 'inicio';
    sync();
  });
  document.addEventListener('visibilitychange', sync);
}
