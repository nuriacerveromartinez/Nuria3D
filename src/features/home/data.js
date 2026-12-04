import { projects } from '../../shared/data/projects.js';
import { perfil, formacion, experiencia } from '../../shared/data/cv.js';

// Portada de Inicio: lo primero que ve quien entra (posible empresa). Quién es, qué hace, qué busca
// y una prueba inmediata de su trabajo: un modelo girando en vivo.
// LIVE: id de projects.js; conviene uno ligero (el martillo pesa ~0,6 MB frente a los 7,5 MB del lobo)
const LIVE = 'martillo';
const live = projects.find((p) => p.id === LIVE && p.model) || projects.find((p) => p.model);

export const hero = {
  hi: 'Hola, soy',
  name: 'Nuria Cervero',
  role: perfil.rol,
  pitch: 'Modelo, animo e ilustro con una idea clara: acercar el arte a todo tipo de personas.',
  seekTitle: 'Qué busco',
  seek: [
    'Mi primer puesto como artista 3D junior en un estudio',
    'Proyectos de accesibilidad, como maquetas táctiles y entornos digitales accesibles',
    'Contenido infantil en animación 2D, 3D e ilustración',
  ],
  live: { model: live.model, poster: live.images[0], title: live.title, game: live.game },
  // Accesos directos a cada disciplina
  doors: [
    ['#mi-3d', 'Modelado 3D', 'Props que puedes girar'],
    ['#corto', 'Animación', 'The Taste of Memories'],
    ['#ilustracion', 'Ilustración', 'More Than Meets the Eye'],
  ],
};

// Para añadir otra pestaña de trabajos al resumen basta con una entrada más aquí
export const works = [
  {
    href: '#mi-3d',
    kind: 'Modelado 3D',
    title: 'Mi 3D',
    text: 'Props y personajes de videojuegos y cine que puedes girar en tiempo real.',
    images: [],
    slides: projects.filter((p) => p.model).map((p) => ({ image: p.images[0], title: p.title, game: p.game })),
    cta: 'Ver los modelos',
  },
  {
    href: '#corto',
    kind: 'Animación 3D · TFG U-tad 2026',
    title: 'The Taste of Memories',
    text: 'Cortometraje de 1 minuto sobre un abuelo, una receta y un recuerdo que sabe a hogar. Proceso, personajes y making of.',
    images: [],
    slides: [
      ['frame-ventana.webp', 'Plano general'],
      ['Cuadro.webp', 'Paneo in · detalle'],
      ['frame-libro.webp', 'Cenital'],
      ['frame-cocina.webp', 'Plano medio lateral'],
      ['frame-sopa.webp', 'Cenital · olla'],
      ['frame-abuelo-sopa.webp', 'Primer plano · clímax'],
      ['PlanoFinal.webp', 'Paneo out'],
    ].map(([f, title], i) => ({ image: `img/TheTasteOfMemories/${f}`, title, game: `Escena ${i + 1} de 7` })),
    cta: 'Ver el proyecto',
  },
  {
    href: '#ilustracion',
    kind: 'Libro ilustrado · More Than Meets the Eye',
    title: 'Ilustración',
    text: 'Una colección de historias ilustradas que visibilizan con naturalidad la discapacidad en la infancia desde la amistad y el juego. Conoce a Isabella, Mateo y a su pandilla a través de sus diseños, láminas y páginas del libro.',
    images: [],
    fit: 'contain',
    slides: [
      ['prota-isabella-recorte.webp', 'Isabella'],
      ['prota-mateo-recorte.webp', 'Mateo'],
      ['amiga.webp', 'Marta'],
      ['amiga-secundaria.webp', 'Sofía'],
      ['lucas.webp', 'Lucas'],
    ].map(([f, title]) => ({ image: `img/libro-ilustrado/personajes/${f}`, title })),
    cta: 'Conocer a los personajes',
  },
];

// La trayectoria de Inicio muestra la experiencia de 3D, aunque no sea la más reciente del CV
const exp3d = experiencia.find((e) => /3D/.test(e[1])) || experiencia[0];

export const path = [
  { when: exp3d[0], what: exp3d[1], where: exp3d[2] },
  { when: formacion[0][0], what: 'Grado Superior de Animación 3D', where: 'U-tad' },
  { when: formacion[1][0], what: formacion[1][1], where: formacion[1][2] },
];
