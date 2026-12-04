// ÚNICA fuente de datos del CV (pestaña Sobre mí). Inicio reutiliza parte de estos datos.

// Cabecera: titular, línea secundaria y resumen (el resumen admite <strong> para resaltar)
export const perfil = {
  rol: 'Artista 3D Junior & Ilustradora',
  enfoque: 'Contenido infantil y accesibilidad',
  lugar: 'Zaragoza, Aragón',
  resumen:
    'Graduada en Animación 3D y Entornos Interactivos con dominio de la lectoescritura Braille y experiencia en educación especial. Busco acercar el arte a todo tipo de personas, aplicando el modelado tridimensional al desarrollo de <strong>maquetas táctiles</strong>, soluciones tiflológicas y entornos digitales accesibles. También quiero desarrollar contenido para los más pequeños a través de la animación 2D, 3D y la ilustración, para que vean la inclusión desde el primer momento.',
};

// [etiqueta, texto visible, enlace (opcional)]
export const contacto = [
  ['Teléfono', '627 73 99 84', 'tel:+34627739984'],
  ['Correo', 'nuriacerveromartinez@gmail.com', 'mailto:nuriacerveromartinez@gmail.com'],
  ['Portfolio', 'nuriacervero.artstation.com', 'https://nuriacervero.artstation.com/'],
  ['Disponibilidad', 'Presencial o teletrabajo · Carnet B'],
];

// [fecha, título, centro, descripción]
export const formacion = [
  ['2024 – 2026', 'Grado Superior de Animación 3D, Juegos y Entornos Interactivos', 'U-tad · modalidad online', 'Animación de personajes, modelado y producción de un cortometraje 3D completo como trabajo final.'],
  ['2022 – 2024', 'Bachillerato de Artes', 'Escuela de Artes de Zaragoza', ''],
];

// [año, curso, centro y detalles]
export const complementaria = [
  ['2026', 'Introducción a la impresión 3D', 'UNED · 24 h · en curso (desde octubre 2026)'],
  ['2026', '¿Tiflotecnologías? Herramientas TIC para la inclusión de personas con discapacidad visual', 'Servicio Nacional de la Discapacidad (SENADIS, Chile) · accesibilidad web y lector de pantalla NVDA'],
  ['2026', 'Educación inclusiva para el alumnado con autismo', 'Autismo España · 35 h · formación integral para docentes'],
  ['2026', 'Introducción a la discapacidad visual', 'ONCE · autoformación'],
  ['2025', 'Monitora de tiempo libre', 'Escuela de tiempo libre Ignis'],
  ['2023', 'Aprendizaje de Braille', 'Curso de lectoescritura'],
];

// [fecha, puesto, empresa, tareas (lista), aptitudes (opcional)] · de la más reciente a la más antigua
export const experiencia = [
  ['Nov. 2026 – actualidad', 'Monitora de transporte escolar', 'Grupo MT · jornada parcial · Zaragoza', [], 'Trabajo con niños, conducta estudiantil'],
  ['Julio – Agosto 2026', 'Monitora de tiempo libre de educación especial', 'Océano Atlántico · jornada completa · Zaragoza', ['Colonias de Zaragalla en el centro de educación especial Jean Piaget.', 'Niños y adolescentes de 3 a 21 años con necesidades especiales.'], 'Dinamización de grupos, comedor'],
  ['Marzo – Julio 2026', 'Prácticas de modelado 3D', 'Vastos Props', ['Modelado 3D integral de props de alta fidelidad geométrica.', 'Diseño y desarrollo de sistemas de encastre.']],
  ['2024', 'Clases extraescolares', 'Colegio «La Anunciata» · Fundación Ozanam', ['Profesora del Programa CODI (Competencias Digitales para la Infancia).']],
];

// [fecha, título, descripción]
export const otras = [
  ['Sept. – Dic. 2025', 'Monitora de tiempo libre', 'Prácticas (160 h) en el CEIP Lucien Briet y el CEIP Marie Curie.'],
  ['2020', 'Voluntariado', 'Clases particulares a personas con necesidades especiales (aprendizaje del uso de la regleta braille) y colaboración en diseño digital de logos con fines sociales.'],
];

// [año, evento, descripción]
export const eventos = [
  ['2023', 'Feria de Ilustradores de Gelsa', 'Participación en ferias de diseño.'],
];

// [herramienta, uso]
export const skills = [
  ['Maya', 'Animación y modelado 3D'],
  ['Blender', 'Animación y modelado 3D'],
  ['Photoshop · Illustrator', 'Adobe'],
  ['After Effects · Premiere Pro', 'Adobe'],
  ['Unreal Engine 5', 'Motor en tiempo real'],
  ['Nuke', 'Composición'],
  ['NVDA · Accesibilidad web', 'Lector de pantalla y tiflotecnología'],
];

export const social = [
  ['Empatía y escucha activa', 'Orientada a comprender las necesidades del usuario.'],
  ['Adaptabilidad', 'Capacidad para ajustar dinámicas educativas y entornos técnicos según el perfil.'],
  ['Comunicación inclusiva', 'Habilidad para interactuar con perfiles diversos.'],
  ['Trabajo en equipo', 'Colaboración estrecha con equipos educativos.'],
];

export const idiomas = [
  ['Español', 'Nativo', 100],
  ['Inglés', 'B2 (certificación en curso)', 70],
  ['Francés', 'B1', 50],
];
