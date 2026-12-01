// Línea de tiempo de tarjetas: [fecha, título, lugar, extra (texto o lista)]
export const timeline = (items) =>
  `<ol class="cv-timeline" data-progress>${items
    .map(
      ([fecha, titulo, lugar, extra]) => `<li class="cv-item"><span class="cv-dot"></span><div class="cv-card">
        <small>${fecha}</small><h3>${titulo}</h3><p class="cv-where">${lugar}</p>
        ${Array.isArray(extra) ? (extra.length ? `<ul>${extra.map((e) => `<li>${e}</li>`).join('')}</ul>` : '') : extra ? `<p>${extra}</p>` : ''}
      </div></li>`,
    )
    .join('')}</ol>`;
