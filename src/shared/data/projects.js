// Todas las imágenes publicadas son .webp (las genera `npm run protect` desde originales/)
const img = (slug, n) => `img/mi-3d/${slug}/${slug}-${n}.webp`;

const cover = (slug) => `img/mi-3d/${slug}/portada.webp`;

export const projects = [
  { id: 'jade', title: 'Cortador de Jade', game: 'Genshin Impact', model: 'models/jade.glb', images: [cover('jade'), img('jade', 1), img('jade', 2)] },
  { id: 'lobo', title: 'Lápida del Lobo', game: 'Genshin Impact', model: 'models/lobo.glb', images: [cover('lobo'), img('lobo', 1), img('lobo', 2)] },
  { id: 'martillo', title: 'Martillo de Jayce', game: 'Arcane', model: 'models/martillo.glb', images: [cover('martillo'), img('martillo', 1), img('martillo', 2), img('martillo', 3), img('martillo', 4)] },
  { id: 'hombreras', title: 'Hombreras de águila', game: 'The Boys', model: 'models/hombreras.glb', images: [cover('hombreras'), img('hombreras', 1), img('hombreras', 2), img('hombreras', 3)] },
  { id: 'casco', title: 'Casco Negro Oscuro', game: 'The Boys', model: 'models/casco.glb', images: [cover('casco'), img('casco', 1), img('casco', 2), img('casco', 3)] },
];
