import { IMG } from './data.js';

// Cada hoja tiene una cara delantera y otra trasera. Rellena `front`/`back` con HTML
// (por ejemplo <img>) cuando haya contenido; las hojas vacías se muestran en blanco.
const spread = (image, side) => ({ spread: { image: `${IMG}${image}`, side } });

export const leaves = [
  { front: { cover: true, image: `${IMG}portada.webp` }, back: spread('paginas-1-2.webp', 'left') },
  { front: spread('paginas-1-2.webp', 'right'), back: spread('paginas-3-4.webp', 'left') },
  { front: spread('paginas-3-4.webp', 'right'), back: spread('paginas-5-6.webp', 'left') },
  { front: spread('paginas-5-6.webp', 'right'), back: { cover: true, end: true } },
];

export const plates = [
  {
    image: 'personajes/prota-diseño completo.webp',
    caption: 'Diseño completo de Isabella, la protagonista',
    speech: 'Diseño completo de Isabella, la protagonista. Se la ve de cuerpo entero con dos coletas, camiseta amarilla, mochila azul, vaqueros y zapatillas rosas. Junto a ella aparecen varias expresiones de su cara: pícara, enfadada y asustada, y unos pajarillos rojos.',
    speechEn: 'Complete design of Isabella, the protagonist. She is shown full length with two pigtails, a yellow T-shirt, a blue backpack, jeans and pink sneakers. Beside her are several facial expressions: mischievous, angry and frightened, and some little red birds.',
  },
  {
    image: 'paginas-limpias-1-2.webp',
    caption: 'Ilustración completa de las páginas 1 y 2',
    speech: 'Páginas uno y dos. En el aula, la profesora, de pelo rizado y vestido amarillo, señala con la mano una pizarra verde con flores dibujadas en tiza. Delante, una niña de coletas y un niño rubio con gafas de sol azules se ríen juntos, ella con el brazo sobre su hombro y él con su bastón blanco plegado en las manos.',
    speechEn: `Pages one and two. In the classroom, the teacher, with curly hair and a yellow dress, points to a green board with flowers drawn in chalk. In front, a girl with pigtails and a blond boy with blue sunglasses laugh together, her arm on his shoulder and his folded white cane in his hands.`,
    pageSpeech: 'Páginas uno y dos. Los martes tenemos clase de arte. Mateo siempre llega puntual, pliega su bastón y se prepara mientras la profesora nos explica la actividad de hoy: pintar un mural con nuestras flores favoritas. Ilustración: en el aula, la profesora señala una pizarra verde con flores dibujadas en tiza ante sus alumnos sentados. El texto aparece también en braille.',
    pageSpeechEn: `Pages one and two. On Tuesdays we have art class. Mateo always arrives on time, folds his cane and gets ready while the teacher explains today's activity: painting a mural with our favourite flowers. Illustration: in the classroom, the teacher points to a green board with flowers drawn in chalk in front of her seated students. The text also appears in braille.`,
  },
  {
    image: 'paginas-limpias-3-4.webp',
    caption: 'Ilustración completa de las páginas 3 y 4',
    speech: 'Páginas tres y cuatro. Tres niños en sus pupitres verdes. A la izquierda, una niña de coletas se inclina para ayudar a un niño rubio con gafas de sol azules, que recorre con las manos un dibujo en relieve. A la derecha, una niña de pelo negro y camiseta azul colorea una flor roja. Sobre las mesas hay lápices, un estuche y un bote de pegamento.',
    speechEn: `Pages three and four. Three children at their green desks. On the left, a girl with pigtails leans over to help a blond boy with blue sunglasses, who runs his hands over a raised drawing. On the right, a black-haired girl in a blue T-shirt colours a red flower. On the desks there are pencils, a pencil case and a glue bottle.`,
    pageSpeech: 'Páginas tres y cuatro. Yo le sujeto el papel para que no se mueva. A su lado he aprendido que el arte no solo se mira, también se toca y se comparte en silencio. Ilustración: tres niños en sus pupitres. Una niña de coletas ayuda a Mateo, que lleva gafas de sol azules y recorre con las manos un dibujo en relieve; a la derecha, una niña de pelo negro pinta una flor roja. El texto aparece también en braille.',
    pageSpeechEn: `Pages three and four. I hold the paper so it doesn't move. Beside him I have learned that art is not only seen, it is also touched and shared in silence. Illustration: three children at their desks. A girl with pigtails helps Mateo, who wears blue sunglasses and runs his hands over a raised drawing; on the right, a black-haired girl paints a red flower. The text also appears in braille.`,
  },
  {
    image: 'paginas-limpias-5-6.webp',
    caption: 'Ilustración completa de las páginas 5 y 6',
    speech: 'Páginas cinco y seis. Unas manos dibujan con un bote azul con la etiqueta 3D una flor de línea gruesa y en relieve sobre un papel blanco. Alrededor hay lápices con etiquetas en braille y un estuche azul, sobre un fondo verde.',
    speechEn: `Pages five and six. Hands draw a thick, raised flower line on white paper with a blue bottle labelled 3D. Around it are pencils with braille labels and a blue pencil case, on a green background.`,
    pageSpeech: 'Páginas cinco y seis. A Mateo le encanta dibujar y pintar. Cuando le vi por primera vez me parecía magia. Sus dedos persiguen las líneas en relieve para no perderse ningún detalle. Ilustración: unas manos dibujan con un bote azul con la etiqueta 3D una flor de línea gruesa y en relieve sobre un papel blanco, rodeadas de lápices con etiquetas en braille y un estuche. El texto aparece también en braille.',
    pageSpeechEn: `Pages five and six. Mateo loves drawing and painting. When I first saw him it seemed like magic. His fingers chase the raised lines so he doesn't miss a single detail. Illustration: hands draw a thick, raised flower line on white paper with a blue bottle labelled 3D, surrounded by pencils with braille labels and a pencil case. The text also appears in braille.`,
  },
];

// Locución de cada posición del libro: portada, tres pliegos y contraportada
export const bookSpeech = [
  ['Portada del libro ilustrado More Than Meets the Eye.', 'Cover of the illustrated book More Than Meets the Eye.'],
  ...plates.slice(1).map((p) => [p.pageSpeech, p.pageSpeechEn]),
  ['Contraportada del libro.', 'Back cover of the book.'],
];
