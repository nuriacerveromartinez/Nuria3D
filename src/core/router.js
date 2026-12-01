import { $, $$ } from '../shared/dom.js';

const TABS = ['inicio', 'corto', 'ilustracion', 'cv', 'mi-3d'];

function route() {
  const hash = location.hash.slice(1) || 'inicio';
  const tab = ['mi-3d', 'corto', 'ilustracion', 'cv'].includes(hash) ? hash : 'inicio';
  for (const t of TABS) $(`#tab-${t}`).hidden = t !== tab;
  document.body.classList.toggle('theme-corto', tab === 'corto');
  document.body.classList.toggle('theme-ilustracion', tab === 'ilustracion');
  $$('.nav nav a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab && !a.dataset.scroll));
  document.dispatchEvent(new CustomEvent('tabchange', { detail: { tab } }));
  if (tab === 'inicio' && hash !== 'inicio') document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  else scrollTo(0, 0);
}

// Cada funcionalidad escucha el evento `tabchange` en lugar de que el router la conozca
export function startRouter() {
  addEventListener('hashchange', route);
  route();
}
