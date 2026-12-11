export const I = (f) => `img/TheTasteOfMemories/${f}`;

export const escenas = [
  ['1', 'Plano general', 'La cámara muestra la casa desde fuera; por la ventana de la cocina vemos al abuelo mientras aparece el título en letras de tinta.'],
  ['2', 'Paneo in · detalle', 'La cámara se acerca a un marco de fotos del pasado, donde aparece una madre con su hijo pequeño.'],
  ['3', 'Cenital', 'Abre un libro de recetas antiguo por la página «Sopa de pollo de mamá».'],
  ['4', 'Plano medio lateral', 'Coge un cucharón metálico y localiza la olla sobre la vitrocerámica.'],
  ['5', 'Cenital · olla', 'La sopa humea. Sus manos la remueven sin parar con el cucharón.'],
  ['6', 'Primer plano · clímax', 'Prueba la sopa y, en un flashback, la madre le entrega el libro. Vuelve al presente, sorprendido y con una sonrisa nostálgica.'],
  ['7', 'Paneo out', 'La cámara vuelve al marco de fotos y aparece «I miss you, Mom». Fundido a negro.'],
];

export const escenaImg = ['frame-ventana.webp', 'Cuadro.webp', 'frame-libro.webp', 'frame-cocina.webp', 'frame-sopa.webp', 'frame-abuelo-sopa.webp', 'PlanoFinal.webp'];

export const referentes = [
  ['ref-one-small-step.webp', 'One Small Step', 'TAIKO Studios', 'Amor y legado entre padre e hija a través de unos zapatos y elipsis temporales sutiles.'],
  ['ref-hair-love.webp', 'Hair Love', 'Sony Pictures Animation', 'Un ritual cotidiano convertido en una declaración de amor familiar.'],
  ['ref-ratatouille.webp', 'Ratatouille', 'Pixar', 'El sabor como memoria involuntaria, una influencia directa en la escena 5.'],
  ['ref-extinguished.webp', 'Extinguished', 'Ringling College', 'Acting cartoon expresivo pero contenido, para el timing del abuelo.'],
  ['ref-jinxy-lucky.webp', 'Jinxy Jenkins & Lucky Lou', 'Bidinger & Kwon', 'Poses claras, arcos suaves y curvas pulidas en el Graph Editor.'],
];

export const fases = [
  ['1', 'Geometría estática', 'Un plano con textura pintada y esferas en movimiento. Se descartó porque resultaba plano y sin densidad líquida.'],
  ['2', 'Fluidos de Maya', 'Calidad fotorrealista, pero tiempos de render exponenciales y cierres inesperados del software.'],
  ['3', 'Malla deformable + constraint', 'Una malla ligada al cucharón con textura granulada y mapa de desplazamiento. Aspecto orgánico, archivo ligero y renders asumibles.'],
];

export const boards = [['Board1.webp', 'Storyboard · apertura'], ['Board2.webp', 'Storyboard · cocina'], ['Board3.webp', 'Storyboard · detalle'], ['BoardManual1.webp', 'Storyboard animado 1'], ['BoardManual2.webp', 'Storyboard animado 2'], ['BoardManual3.webp', 'Storyboard animado 3']];
// La pestaña se cuenta como una película en tres actos. `line` enlaza cada acto con el anterior.
export const actos = [
  { id: 'acto-1', num: 'I', title: 'Preproducción', line: 'Todo empezó en papel, con siete planos, un storyboard y los cortos que me enseñaron a contar sin palabras.' },
  { id: 'acto-2', num: 'II', title: 'Producción', line: 'Con el plan cerrado, tocaba dar vida a la cocina en Maya con sus personajes, sus objetos, su luz y el reto de la sopa.' },
  { id: 'acto-3', num: 'III', title: 'Postproducción', line: 'El último paso fue dar ritmo al minuto con montaje, títulos animados y música.' },
];

// Fichas de personaje: [imagen, nombre, papel, descripción]
export const reparto = [
  ['rig-abuelo.webp', 'El abuelo', 'Protagonista · presente', 'Rig con gran rango de deformación facial y corporal, para sostener todo el acting sin palabras.'],
  ['rig-madre.webp', 'La madre', 'Flashback · recuerdo', 'Rig de poses suaves y tiernas para el recuerdo del flashback.'],
];

// Pipeline de animación en tres tiempos: [título, descripción]
export const pipeline = [
  ['Animación directa', 'Evaluar el ritmo desde el primer momento, en sintonía con el jazz.'],
  ['Pulido en el Graph Editor', 'Arcos suaves, sin movimientos «floaty», con el peso y la cadencia propios de un anciano.'],
  ['Holds y microexpresiones', 'Pestañeos, cejas y comisuras para pasar de la sorpresa a la sonrisa nostálgica.'],
];

// Fotogramas finales de la animación: [imagen, descripción]
export const fotogramas = [['frame-cocina.webp', 'El abuelo en la cocina'], ['frame-abuelo-sopa.webp', 'El abuelo prueba la sopa'], ['frame-madre.webp', 'La madre en el flashback']];
// Libro de recetas contado como proceso: [imagen, proporción ancho/alto, paso, texto].
// La proporción hace que todas las imágenes de la fila tengan la misma altura sin recortar ninguna
// (si se cambia una imagen, actualiza su proporción).
export const bookSteps = [
  ['SoupChickenSoup.webp', 0.703, 'Diseño gráfico', 'Portada y receta interior dibujadas desde cero en <strong>Photoshop</strong>, en inglés por coherencia con el título.'],
  ['substance.webp', 1.393, 'Texturizado', 'Acabado envejecido y desgastado en <strong>Substance Painter</strong> que refuerza el tono nostálgico.'],
  ['frame-libro.webp', 1.782, 'En escena', 'El libro ya integrado en el plano cenital del corto.'],
];
// [imagen, pie, proporción ancho/alto]
export const soupShots = [['maya-sopa.webp', 'Malla deformable en Maya', 2.013], ['frame-sopa.webp', 'Resultado final', 1.779]];
// Postproducción contada como proceso: [imagen, proporción ancho/alto, paso, texto]
export const postSteps = [
  ['tipografia-pruebas.webp', 0.938, 'Pruebas tipográficas', 'Varias tipografías probadas hasta dar con un trazo grueso y fluido para el título.'],
  ['tipografia-final.webp', 1.771, 'Variantes finales', 'Trazo animado con máscaras y Stroke para simular una pluma, en blanco crema para contrastar con la fachada oscura.'],
  ['aftereffects.webp', 1.724, 'Montaje y efectos', 'Montaje en <strong>Premiere</strong> y efectos en <strong>After Effects</strong>, conectados con Dynamic Link.'],
];
