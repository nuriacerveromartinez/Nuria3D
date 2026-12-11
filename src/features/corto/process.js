import { I, fases, reparto, pipeline, fotogramas, bookSteps, soupShots, postSteps } from './data.js';
import { playButtons } from './gallery.js';

// Proceso por pasos (libro de recetas, postproducción): cada paso crece según la proporción de su imagen,
// así todas quedan a la misma altura sin recortar
const steps = (group, list) => `
      <ol class="c-steps">
        ${list.map(([f, ar, t, d], i) => `<li style="--ar:${ar}"><figure><img src="${I(f)}" alt="${t}" data-lb="${group}" loading="lazy" /></figure><div class="c-step-txt"><span class="c-step-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
      </ol>`;


export const production = () => `
    <section class="c-block">
      <h2>Producción en Maya</h2>
      <p class="c-sub">Para centrar el tiempo en la actuación usé rigs profesionales de <strong>ProRigs</strong>.</p>

      <!-- Reparto: fichas de personaje -->
      <div class="c-cast">
        ${reparto.map(([f, name, role, d]) => `<figure><img src="${I(f)}" alt="Rig de ${name.toLowerCase()} en Maya" data-lb="rigs" loading="lazy" /><figcaption><p class="c-mood">${role}</p><h3>${name}</h3><p>${d}</p></figcaption></figure>`).join('')}
      </div>

      <!-- Pipeline de animación en tres tiempos -->
      <h3 class="c-minor">Pipeline de animación</h3>
      <ol class="c-trials c-beats">
        ${pipeline.map(([t, d], i) => `<li class="ok"><span class="c-trial-dot" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
      </ol>

      <!-- Resultado: fotogramas en formato cine, unidos como una tira -->
      <div class="c-reel">
        ${fotogramas.map(([f, alt]) => `<figure><img src="${I(f)}" alt="${alt}" data-lb="frames" loading="lazy" /></figure>`).join('')}
      </div>
      <p class="c-reel-cap">Fotogramas finales del corto</p>
    </section>

    <section class="c-block">
      <h2>Libro de recetas</h2>
      <p class="c-sub">Modelo base descargado; todo el diseño gráfico y texturizado es propio.</p>
      ${steps('book', bookSteps)}
    </section>`;

export const light = () => `
    <section class="c-block">
      <h2>Luz como motor emocional</h2>
      <p class="c-sub">Cinco cámaras y dos atmósferas opuestas.</p>
      <!-- Díptico: noche y día unidos a la misma altura, sin cajas; el contraste lo dan las propias imágenes -->
      <div class="c-diptych">
        <figure class="night">
          <img src="${I('Cuadro.webp')}" alt="Escena nocturna de la cocina, iluminada por una lámpara cálida" data-lb="light" loading="lazy" />
          <figcaption>
            <p class="c-mood">Noche · presente</p>
            <h3>El presente solitario</h3>
            <p>Exterior frío y oscuro; interior con focos cálidos y dorados sobre la vitrocerámica y lámparas auxiliares. Soledad, pero también el calor del hogar.</p>
          </figcaption>
        </figure>
        <figure class="day">
          <img src="${I('frame-madre.webp')}" alt="Flashback diurno con la madre bañada en luz suave" data-lb="light" loading="lazy" />
          <figcaption>
            <p class="c-mood">Día · recuerdo</p>
            <h3>El recuerdo de la madre</h3>
            <p>Luz difusa, suave y sobreexpuesta, sin sombras duras, para transmitir la pureza atemporal de los recuerdos felices.</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="c-block">
      <h2>El dilema de la sopa</h2>
      <p class="c-sub">El mayor reto técnico fue equilibrar calidad y viabilidad.</p>
      <ol class="c-trials">
        ${fases.map(([n, t, d], i, all) => {
          const ok = i === all.length - 1; // la última prueba es la que se quedó
          return `<li class="${ok ? 'ok' : 'off'}"><span class="c-trial-dot" aria-hidden="true">${n}</span><p class="c-trial-tag">${ok ? 'Solución' : 'Descartada'}</p><h3>${t}</h3><p>${d}</p></li>`;
        }).join('')}
      </ol>
      <div class="c-row">
        ${soupShots.map(([f, cap, ar]) => `<figure style="--ar:${ar}"><img src="${I(f)}" alt="${cap}" data-lb="soup" loading="lazy" /><figcaption>${cap}</figcaption></figure>`).join('')}
      </div>
    </section>`;

export const wrapUp = () => `
    <section class="c-block">
      <h2>Postproducción y sonido</h2>
      <p class="c-sub">La banda sonora es un jazz suave de tempo medio-alegre, sincronizado con los momentos clave de la animación.</p>
      ${steps('post', postSteps)}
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
