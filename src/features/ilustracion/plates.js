import { IMG } from './data.js';

// Cada hoja tiene una cara delantera y otra trasera. Rellena `front`/`back` con HTML
// (por ejemplo <img>) cuando haya contenido; las hojas vacías se muestran en blanco.
const spread = (image, side) => ({ spread: { image: `${IMG}${image}`, side } });

// Pliegos del libro, en orden de lectura (cada uno ocupa dos páginas enfrentadas)
const SPREADS = ['1-2', '3-4', '5-6', '7-8', '9-10', '11-12'].map((n) => `paginas-${n}.webp`);

// La primera hoja lleva la portada delante; cada hoja siguiente, la mitad derecha de un pliego delante
// y la izquierda del siguiente detrás. La última se cierra con la contraportada.
export const leaves = [
  { front: { cover: true, image: `${IMG}portada.webp` }, back: spread(SPREADS[0], 'left') },
  ...SPREADS.map((img, i) => ({
    front: spread(img, 'right'),
    back: SPREADS[i + 1] ? spread(SPREADS[i + 1], 'left') : { cover: true, end: true },
  })),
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
    speech: 'Páginas tres y cuatro. Unas manos dibujan con un bote azul con la etiqueta 3D una flor de línea gruesa y en relieve sobre un papel blanco. Alrededor hay lápices con etiquetas en braille y un estuche azul, sobre un fondo verde.',
    speechEn: `Pages three and four. Hands draw a thick, raised flower line on white paper with a blue bottle labelled 3D. Around it are pencils with braille labels and a blue pencil case, on a green background.`,
    pageSpeech: 'Páginas tres y cuatro. A Mateo le encanta dibujar y pintar. Cuando le vi por primera vez me parecía magia. Sus dedos persiguen las líneas en relieve para no perderse ningún detalle. Ilustración: unas manos dibujan con un bote azul con la etiqueta 3D una flor de línea gruesa y en relieve sobre un papel blanco, rodeadas de lápices con etiquetas en braille y un estuche. El texto aparece también en braille.',
    pageSpeechEn: `Pages three and four. Mateo loves drawing and painting. When I first saw him it seemed like magic. His fingers chase the raised lines so he doesn't miss a single detail. Illustration: hands draw a thick, raised flower line on white paper with a blue bottle labelled 3D, surrounded by pencils with braille labels and a pencil case. The text also appears in braille.`,
  },
  {
    image: 'paginas-limpias-5-6.webp',
    caption: 'Ilustración completa de las páginas 5 y 6',
    speech: 'Páginas cinco y seis. Tres niños en sus pupitres verdes. A la izquierda, una niña de coletas se inclina para ayudar a un niño rubio con gafas de sol azules, que recorre con las manos un dibujo en relieve. A la derecha, una niña de pelo negro y camiseta azul colorea una flor roja. Sobre las mesas hay lápices, un estuche y un bote de pegamento.',
    speechEn: `Pages five and six. Three children at their green desks. On the left, a girl with pigtails leans over to help a blond boy with blue sunglasses, who runs his hands over a raised drawing. On the right, a black-haired girl in a blue T-shirt colours a red flower. On the desks there are pencils, a pencil case and a glue bottle.`,
    pageSpeech: 'Páginas cinco y seis. Yo le sujeto el papel para que no se mueva. A su lado he aprendido que el arte no solo se mira, también se toca y se comparte en silencio. Ilustración: tres niños en sus pupitres. Una niña de coletas ayuda a Mateo, que lleva gafas de sol azules y recorre con las manos un dibujo en relieve; a la derecha, una niña de pelo negro pinta una flor roja. El texto aparece también en braille.',
    pageSpeechEn: `Pages five and six. I hold the paper so it doesn't move. Beside him I have learned that art is not only seen, it is also touched and shared in silence. Illustration: three children at their desks. A girl with pigtails helps Mateo, who wears blue sunglasses and runs his hands over a raised drawing; on the right, a black-haired girl paints a red flower. The text also appears in braille.`,
  },
  {
    image: 'paginas-limpias-7-8.webp',
    caption: 'Ilustración completa de las páginas 7 y 8',
    speech: 'Páginas siete y ocho. Una niña de pelo negro y camiseta azul celeste sostiene una hoja de papel con las dos manos y sonríe con la boca abierta, sorprendida. A su alrededor se enroscan espirales de colores sobre un fondo de acuarela.',
    speechEn: `Pages seven and eight. A black-haired girl in a light blue T-shirt holds a sheet of paper in both hands and smiles open-mouthed, surprised. Coloured swirls curl around her on a watercolour background.`,
    pageSpeech: 'Páginas siete y ocho. ¡Wow! Qué colores tan bonitos, Mateo. ¿Cómo se te han ocurrido? Ilustración: una niña de pelo negro sostiene una hoja de papel y sonríe sorprendida, rodeada de espirales de colores. El texto aparece también en braille.',
    pageSpeechEn: `Pages seven and eight. Wow! What beautiful colours, Mateo. How did you think of them? Illustration: a black-haired girl holds a sheet of paper and smiles in surprise, surrounded by coloured swirls. The text also appears in braille.`,
  },
  {
    image: 'paginas-limpias-9-10.webp',
    caption: 'Ilustración completa de las páginas 9 y 10',
    speech: 'Páginas nueve y diez. Mateo, con gafas de sol azules y camiseta de rayas celestes, está tumbado bocarriba sobre la hierba con los brazos abiertos y sonríe. A su alrededor hay flores rojas y moradas y dos mariposas naranjas.',
    speechEn: `Pages nine and ten. Mateo, wearing blue sunglasses and a light blue striped T-shirt, lies on his back on the grass with his arms spread wide, smiling. Around him are red and purple flowers and two orange butterflies.`,
    pageSpeech: 'Páginas nueve y diez. Las flores son suaves como la hierba, por eso son verdes, me recuerdan a los paseos con mamá en el parque. También son amarillas como el sol, porque necesitan su luz para crecer. Ilustración: Mateo está tumbado sobre la hierba con los brazos abiertos, rodeado de flores y mariposas.',
    pageSpeechEn: `Pages nine and ten. Flowers are soft like the grass, that's why they are green, they remind me of walks in the park with mum. They are also yellow like the sun, because they need its light to grow. Illustration: Mateo lies on the grass with his arms spread wide, surrounded by flowers and butterflies.`,
  },
  {
    image: 'paginas-limpias-11-12.webp',
    caption: 'Ilustración completa de las páginas 11 y 12',
    speech: 'Páginas once y doce. Sobre un fondo verde, un papel blanco sujeto con cinta muestra una flor de contorno grueso y en relieve, con pétalos pintados de azul, verde y amarillo y el centro rojo. Alrededor hay lápices de colores con etiquetas en braille y un estuche azul.',
    speechEn: `Pages eleven and twelve. On a green background, a sheet of white paper held down with tape shows a flower with a thick, raised outline, its petals coloured blue, green and yellow and its centre red. Around it are coloured pencils with braille labels and a blue pencil case.`,
    pageSpeech: 'Páginas once y doce. Las flores son suaves como la hierba, por eso son verdes, me recuerdan a los paseos con mamá en el parque. También son amarillas como el sol, porque necesitan su luz para crecer. Ilustración: la flor en relieve de Mateo, ya pintada de azul, verde y amarillo con el centro rojo, rodeada de lápices con etiquetas en braille. El texto aparece también en braille.',
    pageSpeechEn: `Pages eleven and twelve. Flowers are soft like the grass, that's why they are green, they remind me of walks in the park with mum. They are also yellow like the sun, because they need its light to grow. Illustration: Mateo's raised flower, now coloured blue, green and yellow with a red centre, surrounded by pencils with braille labels. The text also appears in braille.`,
  },
];

// Locución de cada posición del libro: portada, tres pliegos y contraportada
export const bookSpeech = [
  ['Portada del libro ilustrado More Than Meets the Eye.', 'Cover of the illustrated book More Than Meets the Eye.'],
  ...plates.slice(1).map((p) => [p.pageSpeech, p.pageSpeechEn]),
  ['Contraportada del libro.', 'Back cover of the book.'],
];
