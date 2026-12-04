// Línea de tiempo editorial (sin tarjetas): [fecha, título, lugar, extra (texto o lista), aptitudes (opcional)]
// La línea y los puntos ya ordenan el contenido; el texto va directamente sobre el fondo.
export const timeline = (items) =>
  `<ol class="cv-timeline" data-progress>${items
    .map(
      ([fecha, titulo, lugar, extra, aptitudes]) => `<li class="cv-item"><span class="cv-dot"></span><div class="cv-entry">
        <small class="cv-date">${fecha}</small><h3>${titulo}</h3>${lugar ? `<p class="cv-where">${lugar}</p>` : ''}
        ${Array.isArray(extra) ? (extra.length ? `<ul>${extra.map((e) => `<li>${e}</li>`).join('')}</ul>` : '') : extra ? `<p>${extra}</p>` : ''}
        ${aptitudes ? `<p class="cv-apt"><span>Aptitudes</span> ${aptitudes}</p>` : ''}
      </div></li>`,
    )
    .join('')}</ol>`;
