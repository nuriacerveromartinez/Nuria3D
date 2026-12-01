import { projects } from '../../shared/data/projects.js';
import { formacion, experiencia } from '../../shared/data/cv.js';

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
    text: 'Cortometraje de 1 minuto: un abuelo, una receta y un recuerdo que sabe a hogar. Proceso, personajes y making of.',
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

export const path = [
  { when: experiencia[0][0], what: experiencia[0][1], where: experiencia[0][2] },
  { when: formacion[0][0], what: 'Grado Superior de Animación 3D', where: 'U-tad' },
  { when: formacion[1][0], what: formacion[1][1], where: formacion[1][2] },
];
