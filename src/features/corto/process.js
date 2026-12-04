import { I, fases, rigs, bookShots, soupShots, postShots } from './data.js';
import { gallery, playButtons } from './gallery.js';

const frameImg = (f, alt) => `<figure><img src="${I(f)}" alt="${alt}" data-lb="frames" loading="lazy" /></figure>`;

export const production = () => `
    <section class="c-block">
      <h2>Producción en Maya</h2>
      <p class="c-sub">Flujo directo con curvas activas y un pulido exhaustivo en el Graph Editor.</p>
      <div class="c-two">
        <div>
          <h3>Personajes y assets</h3>
          <p>Para centrar el tiempo en la actuación usé rigs profesionales de <strong>ProRigs</strong>: un abuelo con gran rango de deformación facial y corporal, y una madre joven de poses suaves y tiernas para el flashback.</p>
          <h3>Pipeline de animación</h3>
          <ul class="c-list">
            <li><strong>Animación directa:</strong> evaluar el ritmo desde el primer momento, en sintonía con el jazz.</li>
            <li><strong>Pulido en el Graph Editor:</strong> arcos suaves, sin movimientos «floaty», con peso y cadencia propios de un anciano.</li>
            <li><strong>Holds y microexpresiones:</strong> pestañeos, cejas y comisuras para pasar de la sorpresa a la sonrisa nostálgica.</li>
          </ul>
        </div>
        ${gallery('rigs', rigs, 'two')}
      </div>
      <div class="c-frames">
        ${frameImg('frame-abuelo.webp', 'Abuelo')}
        ${frameImg('frame-abuelo-sopa.webp', 'Abuelo probando la sopa')}
        ${frameImg('frame-madre.webp', 'Madre en el flashback')}
      </div>
    </section>

    <section class="c-block">
      <h2>Libro de recetas</h2>
      <p class="c-sub">Modelo base descargado; todo el diseño gráfico y texturizado es propio.</p>
      <div class="c-two">
        <div>
          <p>Diseñé desde cero en <strong>Photoshop</strong> la portada y la receta interior (en inglés, por coherencia con el título), y la texturicé en <strong>Substance Painter</strong> con un acabado envejecido y desgastado que refuerza el tono nostálgico.</p>
        </div>
        ${gallery('book', bookShots, 'three')}
      </div>
    </section>`;

export const light = () => `
    <section class="c-block">
      <h2>Luz como motor emocional</h2>
      <p class="c-sub">Cinco cámaras y dos atmósferas opuestas.</p>
      <div class="c-light">
        <article class="night">
          <h3>El presente solitario</h3>
          <p>Noche. Exterior frío y oscuro; interior con focos cálidos y dorados sobre la vitrocerámica y lámparas auxiliares. Soledad, pero también el calor del hogar.</p>
          <img src="${I('Cuadro.webp')}" alt="Escena nocturna" data-lb="light" loading="lazy" />
        </article>
        <article class="day">
          <h3>El recuerdo de la madre</h3>
          <p>Día. Luz difusa, suave y sobreexpuesta, sin sombras duras, para transmitir la pureza atemporal de los recuerdos felices.</p>
          <img src="${I('frame-madre.webp')}" alt="Flashback diurno" data-lb="light" loading="lazy" />
        </article>
      </div>
    </section>

    <section class="c-block">
      <h2>El dilema de la sopa</h2>
      <p class="c-sub">El mayor reto técnico fue equilibrar calidad y viabilidad.</p>
      <ol class="c-phases">
        ${fases.map(([n, t, d]) => `<li><span class="n">${n}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
      </ol>
      ${gallery('soup', soupShots, 'two')}
    </section>`;

export const wrapUp = () => `
    <section class="c-block">
      <h2>Postproducción y sonido</h2>
      <div class="c-two">
        <div>
          <p>Montaje en <strong>Premiere</strong> y efectos en <strong>After Effects</strong>, conectados con Dynamic Link. Hice pruebas tipográficas hasta dar con un trazo grueso y fluido, animado con máscaras y Stroke para simular una pluma, en blanco crema para contrastar con la fachada oscura.</p>
          <p>La banda sonora es un jazz suave de tempo medio-alegre, sincronizado con los momentos clave de la animación.</p>
        </div>
        ${gallery('post', postShots, 'three')}
      </div>
    </section>

    <section class="c-block c-quote">
      <h2>Aprendizaje</h2>
      <blockquote>Sustituir la simulación por una malla deformable no fue renunciar a la calidad, sino un ejercicio de optimización con mentalidad de producción.</blockquote>
      <p>Pasar de una luz diurna plana a una noche de alto contraste aumentó la complejidad del render, pero dio al corto la profundidad que pedía el guion. Aprendí a mantener el pipeline flexible y abierto a mejoras.</p>
    </section>

    <section class="c-block c-end">
      <h2>¿Lo vemos?</h2>
      ${playButtons('<a class="btn c-ghost" href="https://vimeo.com/1197758523" target="_blank" rel="noopener">Vimeo</a>\n        <a class="btn c-ghost" href="https://nuriacervero.artstation.com/" target="_blank" rel="noopener">ArtStation</a>')}
    </section>`;
