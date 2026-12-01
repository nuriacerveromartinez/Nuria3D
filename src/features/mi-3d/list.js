import { projects } from '../../shared/data/projects.js';
import { $ } from '../../shared/dom.js';

// Lista horizontal de modelos; `onSelect` recibe el id del elegido
export function setupList(onSelect) {
  const list = $('#model-list');
  list.innerHTML = projects
    .map(
      (p) => `
    <li class="${p.model || p.video ? '' : 'disabled'}" data-id="${p.id}">
      <img src="${p.images[0]}" alt="" />
      <div><strong>${p.title}</strong><small>${p.model || p.video ? p.game + (p.video ? ' · Vídeo' : '') : 'Próximamente'}</small></div>
    </li>`,
    )
    .join('');
  list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li || li.classList.contains('disabled')) return;
    onSelect(li.dataset.id);
  });
}
