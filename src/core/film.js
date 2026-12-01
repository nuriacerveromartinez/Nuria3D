import { $ } from '../shared/dom.js';

// Reproductor del cortometraje a pantalla completa (se abre con cualquier [data-play])
export function initFilm() {
  const film = $('#film');
  const video = $('video', film);

  const open = () => {
    if (!video.src) video.src = 'video/TheTasteOfMemories.mp4';
    film.hidden = false;
    video.play().catch(() => {});
  };
  const close = () => {
    video.pause();
    film.hidden = true;
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-play]')) open();
  });
  film.addEventListener('click', (e) => {
    if (e.target === film || e.target.closest('.lb-close')) close();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !film.hidden) close();
  });
}
