import './mi-3d.css';
import { projects } from '../../shared/data/projects.js';
import { $ } from '../../shared/dom.js';
import { setupList } from './list.js';
import { selectModel, step, setAutoRotate, resetView } from './stage.js';

export function mountMi3d() {
  setupList(selectModel);
  $('#btn-prev').addEventListener('click', () => step(-1));
  $('#btn-next').addEventListener('click', () => step(1));
  addEventListener('keydown', (e) => {
    if ($('#tab-mi-3d').hidden || e.target.closest('video')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  $('#btn-rotate').addEventListener('click', (e) => {
    e.currentTarget.classList.toggle('active');
    setAutoRotate(e.currentTarget.classList.contains('active'));
  });
  $('#btn-reset').addEventListener('click', resetView);

  // El primer modelo se carga la primera vez que se abre la pestaña
  let first = true;
  document.addEventListener('tabchange', (e) => {
    if (e.detail.tab !== 'mi-3d' || !first) return;
    first = false;
    selectModel(projects.find((p) => p.model).id);
  });
}
