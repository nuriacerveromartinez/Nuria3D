export const IMG = 'img/libro-ilustrado/';

export const hero = {
  cover: 'Portada-principal.webp',
  alt: 'Portada ilustrada de More Than Meets the Eye, con sus personajes protagonistas',
  titleLines: ['More Than', 'Meets the Eye'],
  eyebrow: 'Proyecto de libro ilustrado',
  lead: 'Una colección de historias ilustradas que visibilizan con naturalidad la discapacidad en la infancia desde la amistad y el juego.',
};

export const cast = {
  eyebrow: 'El reparto',
  title: 'Conoce a los personajes',
  sub: 'Diseños originales, con detalles visuales que hacen reconocible a cada personaje.',
};

// scale: altura relativa de cada personaje, medida sobre la portada (Marta = 1), para que se vean en proporción
export const protagonists = [
  {
    key: 'Isabella',
    scale: 0.95,
    voice: 'mujer',
    image: 'prota-isabella-recorte.webp',
    alt: 'Isabella, con mochila y dos coletas',
    text: 'Una niña muy activa, llena de curiosidad y con ganas de aprender de sus amigos.',
    speech: 'Isabella. Lleva dos coletas, camiseta amarilla, mochila azul, vaqueros y zapatillas rosas. Una niña muy activa, llena de curiosidad y con ganas de aprender de sus amigos.',
    speechEn: 'Isabella. She wears two pigtails, a yellow T-shirt, a blue backpack, jeans and pink sneakers. A very active girl, full of curiosity and eager to learn from her friends.',
    link: true,
  },
  {
    key: 'Mateo',
    scale: 0.88,
    voice: 'hombre',
    image: 'prota-mateo-recorte.webp',
    alt: 'Mateo, con gafas de sol azules y bastón blanco',
    text: 'Un niño creativo, independiente y apasionado por el dibujo, que siente los colores a través del tacto y la imaginación.',
    speech: 'Mateo. Lleva gafas de sol azules, camiseta de rayas celestes, mochila azul marino, vaqueros oscuros, zapatillas rojas y un bastón blanco. Un niño creativo, independiente y apasionado por el dibujo, que siente los colores a través del tacto y la imaginación.',
    speechEn: 'Mateo. He wears blue sunglasses, a light blue striped T-shirt, a navy backpack, dark jeans, red sneakers and a white cane. A creative, independent boy passionate about drawing, who feels colours through touch and imagination.',
    link: false,
  },
];

export const friendsIntro = { eyebrow: 'A su lado', title: 'Sus amigos', text: 'Detalles de diseño del resto de la pandilla.' };

export const friends = [
  { name: 'Marta', scale: 1, voice: 'mujer', image: 'personajes/amiga.webp', alt: 'Diseño de Marta, una niña con prótesis en la pierna', look: 'Lleva una prótesis en la pierna.', lookEn: 'She wears a prosthetic leg.', text: 'Una niña divertida, con vocación por el deporte, siempre lista para correr y saltar adaptando su prótesis a cada nueva aventura.', speechEn: 'Marta. She wears a prosthetic leg. A fun-loving girl with a passion for sport, always ready to run and jump, adapting her prosthesis to every new adventure.' },
  { name: 'Sofía', scale: 0.92, voice: 'mujer', image: 'personajes/amiga-secundaria.webp', alt: 'Diseño de Sofía, con lazo rosa y camiseta con arcoíris', look: 'Lleva un lazo rosa y una camiseta con arcoíris.', lookEn: 'She wears a pink bow and a rainbow T-shirt.', text: 'La hermana mayor de Lucas, una niña atenta y empática que siempre sabe cómo conectar a su hermano con los juegos de toda la pandilla.', speechEn: `Sofía. She wears a pink bow and a rainbow T-shirt. Lucas's older sister, an attentive and empathetic girl who always knows how to connect her brother with the whole gang's games.` },
  { name: 'Lucas', scale: 0.74, voice: 'hombre', image: 'personajes/lucas.webp', alt: 'Diseño de Lucas, con auriculares verdes y una tablet', look: 'Lleva auriculares verdes y una tablet.', lookEn: 'He wears green headphones and carries a tablet.', text: 'Un niño muy ordenado y cuidadoso. Amante de los animales, en especial las aves. Comparte sus ideas y emociones a través de su tablet con pictogramas y sus propias palabras.', speechEn: 'Lucas. He wears green headphones and carries a tablet. A very tidy and careful boy. He loves animals, especially birds. He shares his ideas and emotions through his tablet with pictograms and his own words.' },
];

// «¿Por qué este libro?»: lo anuncia el botón central inferior y, de vez en cuando, el pajarito que se asoma
export const why = {
  button: '¿Por qué este libro?',
  bird: 'pajaro-asoma.gif',
  eyebrow: 'Detrás del libro',
  title: '¿Por qué este libro?',
  image: 'personajes/Nuria.webp',
  alt: 'Ilustración de Nuria, la autora, sonriendo con un pincel en la mano',
  // Un párrafo por elemento. Si se vacía, se muestra `soon`.
  text: [
    '¡Hola! Soy Nuria, una artista apasionada por contar historias que abrazan la diversidad. Mi trabajo en aulas junto a niños y niñas con distintas capacidades me ha enseñado que la inclusión no se explica con grandes discursos, sino compartiendo lápices, juegos y aventuras. Este proyecto nace de esas experiencias reales, transformándolas en ilustraciones llenas de color, empatía y autenticidad.',
  ],
  // Firma manuscrita al pie de la nota (solo se muestra si hay texto)
  sign: 'Nuria',
  soon: 'Muy pronto te contaré aquí por qué nació este libro.',
};

export const bookIntro ={ title: 'El libro por dentro', sub: 'Pasa las páginas con las flechas o haciendo clic en la hoja.' };
export const platesIntro = { title: 'Ilustraciones y bocetos', sub: 'La lámina completa de la protagonista y los pliegos ilustrados, mostrados sin recortar.' };
