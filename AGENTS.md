# AGENTS.md — Portfolio de Nuria Cervero

Guía para cualquier agente (IA o persona) que trabaje en este repositorio. Describe **cómo está construido** el portfolio y las **reglas técnicas** a respetar.

> ⚠️ Las **reglas de diseño** (tipografía, espaciados, tono visual, componentes) **aún no están cerradas**. No inventes ni "normalices" estilos por tu cuenta: se añadirán en una sección propia cuando se definan.

---

## 1. Qué es

Portfolio web de **Nuria Cervero Martínez**, animadora y modeladora 3D. Una sola página (SPA) en español con cinco pestañas:

| Pestaña | Hash | Contenido |
|---|---|---|
| Inicio | `#inicio` | Portada de presentación (quién es, qué busca, modelo 3D girando en vivo y accesos a cada disciplina), "Mi recorrido", resumen de trabajos (carruseles), contacto |
| Mi 3D | `#mi-3d` | Visor 3D interactivo (three.js) de props modelados |
| El corto | `#corto` | Making of del cortometraje *The Taste of Memories* (TFG U-tad 2026) |
| Ilustración | `#ilustracion` | Libro ilustrado *More Than Meets the Eye*: personajes, libro 3D que pasa páginas, láminas, voz/accesibilidad |
| Sobre mí | `#cv` | Currículum completo (imprimible como PDF) |

## 2. Stack

- **Vite 8** (dev server y build). Sin framework: **JavaScript vanilla con ES modules**.
- **three.js** (`three/webgpu`, WebGPURenderer con fallback automático a WebGL2) solo para el visor 3D.
- CSS plano, importado desde los módulos JS (Vite lo agrupa).
- Fuentes de Google Fonts cargadas en [index.html](index.html): Outfit, Playfair Display, Kaushan Script, Patrick Hand.
- Sin TypeScript, sin linters, sin tests.

### Comandos

```bash
npm run dev       # servidor de desarrollo
npm run build     # build de producción en dist/
npm run preview   # sirve dist/
npm run voices    # genera los mp3 de locución que falten (ver §6)
npm run protect   # marca de agua + metadatos de derechos: originales/ → public/ (ver §8)
```

`vite.config.js` usa `base: './'` → **todas las rutas de assets son relativas** (`img/...`, `models/...`, sin `/` inicial). Mantenlo así para que funcione en cualquier hosting/subcarpeta.

## 3. Estructura de carpetas

```
index.html              # esqueleto: nav, contenedores de pestañas, visor 3D, lightbox, reproductor (la portada de Inicio la genera home/)
src/
  main.js               # punto de entrada: monta cada feature e inicializa el core
  core/                 # infraestructura transversal (no sabe nada de contenido)
    router.js           # router por hash; muestra/oculta pestañas y emite `tabchange`
    lightbox.js         # visor de imágenes para img[data-lb]
    film.js             # reproductor a pantalla completa del corto ([data-play])
    reveal.js           # animaciones de aparición al hacer scroll + vídeos de fondo .bg-video
    scroll.js           # barra de progreso, timelines [data-progress], parallax, [data-print]
    protect.js          # bloquea clic derecho/arrastre/pulsación larga en imágenes, vídeos y canvas
  shared/
    dom.js              # $, $$, reduceMotion, isCalm, ease
    components.js       # fragmentos HTML reutilizables (listenBtn, sectionHeading, ctaButton…)
    voices.js           # clave de audio (clipKey), lista de voces, utilidades de locución
    data/
      cv.js             # ÚNICA fuente de datos del CV (formación, experiencia, skills, idiomas…)
      projects.js       # ÚNICA fuente de los modelos 3D (id, título, juego, .glb, imágenes)
  features/             # una carpeta por pestaña/funcionalidad
    home/ mi-3d/ corto/ ilustracion/ cv/ a11y/
  styles/
    palette.css         # ÚNICA fuente de verdad de colores (variables CSS)
    base.css            # reset, nav, hero, botones, secciones, estilos globales
scripts/
  generate-voices.mjs   # genera public/audio/** con Microsoft Edge TTS
public/                 # assets servidos tal cual (img, models, video, audio, fonts)
Modelos/                # ORIGINALES de trabajo (fbx/obj/stl/capturas). NO se publican.
originales/             # MAESTROS sin marca de agua de public/img y public/models. NO se publican (ver §8).
  fuentes/              # archivos fuente que no se sirven (p. ej. Pajaro.gif original)
dist/                   # salida del build. No editar a mano.
```

## 4. Arquitectura y patrones

### Arranque
[src/main.js](src/main.js) llama en orden a `mountHome`, `mountCorto`, `mountCv`, `mountIlustracion`, `mountA11y`, `initLightbox`, `initFilm`, `mountMi3d`, `startRouter`, `initReveals`, `initScrollEffects`. Todo el HTML de las pestañas se genera **al cargar**, antes de que arranquen reveal/scroll (que buscan elementos en el DOM). Si añades una feature, móntala **antes** de `initReveals()`.

### Features
Cada feature tiene un `index.js` que exporta `mountX(root)`:
1. importa su propio CSS (`import './x.css'`),
2. genera HTML con **template strings** (funciones pequeñas que devuelven strings) y lo asigna con `root.innerHTML = ...`,
3. después engancha el comportamiento (`initX(root)`).

Separación habitual dentro de cada feature:
- `data.js` → contenido (textos, listas, rutas de imágenes),
- archivos de sección/plantilla → generan HTML,
- archivos de comportamiento → eventos/animación.

**Para cambiar contenido, toca los `data.js` / `shared/data/*`, no las plantillas.**

### Router
- Hash-based ([src/core/router.js](src/core/router.js)). Pestañas válidas: `inicio`, `mi-3d`, `corto`, `ilustracion`, `cv`. Cualquier otro hash cae en `inicio` y, si coincide con un id, hace scroll a él.
- Cada pestaña es `<section id="tab-<nombre>" class="tab">`, se ocultan con `hidden`.
- Añade `body.theme-corto` / `body.theme-ilustracion` según la pestaña (cada una tiene paleta propia).
- Emite `document` → `CustomEvent('tabchange', { detail: { tab } })`. **Las features escuchan este evento**; el router no conoce a las features. Para añadir una pestaña: añadirla a `TABS` y a la lista de hashes válidos en `router.js`, crear su `<section>` y su enlace en la nav de `index.html`.

### Comportamiento por atributos `data-*` (delegación global)
| Atributo | Efecto | Dónde se gestiona |
|---|---|---|
| `img[data-lb="grupo"]` | Abre en lightbox; recorre las imágenes del mismo grupo; accesible por teclado | core/lightbox.js, a11y/index.js |
| `[data-play]` | Abre el corto a pantalla completa | core/film.js |
| `[data-print]` | `window.print()` (ahora sin uso: el botón del CV descarga `public/CV-Nuria-Cervero.pdf`) | core/scroll.js |
| `[data-progress]` / `.c-timeline` | Timeline que se ilumina con el scroll (`--p`, `.lit`) | core/scroll.js |
| `[data-speak]`, `data-speak-en`, `data-gender` | Botón "Escuchar" con locución | a11y/voice.js |
| `[data-slides]` | Carrusel con fundido automático en Inicio | home/slides.js |
| `[data-montage]` | Escaleta del corto como mesa de montaje (monitor + línea de tiempo; en escritorio se fija y avanza con el scroll) | corto/montage.js |
| `[data-live-model="models/x.glb"]` | Modelo 3D en vivo de la portada de Inicio | home/live-model.js |
| `.bg-video` | Vídeo de fondo que solo se reproduce mientras está visible | core/reveal.js |

Las animaciones de aparición se aplican a los selectores de la constante `REVEAL` en [src/core/reveal.js](src/core/reveal.js). Si creas un bloque nuevo que deba aparecer al hacer scroll, añade su selector ahí.

### Colores
- Todo color va en [src/styles/palette.css](src/styles/palette.css) como variable CSS. **No escribas hex sueltos en otros CSS.**
- `palette.css` tiene cuatro bloques separados:
  1. **Base**: `--blanco` (#ffffff) y `--negro` (#070707).
  2. **Paleta general** (por defecto: Inicio, Mi 3D, Sobre mí, barra, pie, lightbox). Cuatro colores de identidad: `--ocean` (#104B68, principal), `--ink` (#082D40, visor 3D y fondos oscuros), `--pacific` (#78AEB2, iluminación 3D y detalles; no para texto sobre claro) y `--sunlight` (#F2C66D, llamadas a la acción y detalles; encima, texto `--ink`). Neutro de fondo `--niebla` (tinte de Pacific) y derivado `--texto-suave` para textos secundarios. Canales `--x-rgb` para `rgba(var(--x-rgb), .5)`.
  3. **El corto**: `--c-*` bajo `body.theme-corto`.
  4. **Ilustración**: `--i-*` bajo `body.theme-ilustracion`; el libro 3D usa `--i-book-*`, independientes de la paleta general.
- Peso visual de la paleta general: **60 % neutros · 25 % azules · 15 % acentos**. No añadas colores nuevos: usa estos o transparencias suyas.
- **Sin degradados entre dos colores**: fondos planos. Solo se permiten veladuras de un único color con transparencia (p. ej. para leer texto sobre vídeo).
- El visor 3D lee `--pacific` y `--niebla` desde JS (`getComputedStyle`): deben seguir siendo hex simples (nada de `color-mix`), porque three.js no los entiende.

## 5. Visor 3D (pestaña Mi 3D)

- Datos en [src/shared/data/projects.js](src/shared/data/projects.js). Cada proyecto: `{ id, title, game, model: 'models/x.glb', images: [...] }`. Opcionalmente `video` en lugar de `model` (se muestra en `<video>`). Sin `model` ni `video` → aparece como "Próximamente".
- `images[0]` es la miniatura de la lista y la diapositiva de Inicio.
- [src/shared/viewer.js](src/shared/viewer.js) (three.js) se carga siempre con **`import()` dinámico** → no lo importes estáticamente o meterás three.js en el bundle inicial. Lo usan Mi 3D (al abrir la pestaña) y la portada de Inicio (`home/live-model.js`: se descarga cuando el navegador queda libre, pausa el render cuando no se ve y en táctil va sin interacción para no bloquear el scroll). El modelo de la portada se elige con `LIVE` en `home/data.js`; conviene uno ligero.
- Cámara fija de frente, ligeramente elevada (`ELEV` ≈ 11°, para que el suelo se vea en perspectiva): solo rota en eje vertical (sin zoom ni pan), auto-rotación que se pausa al arrastrar.
- Suelo (`buildGround` en `shared/viewer.js`): malla `--pacific` y sombra de contacto, dibujadas como texturas de canvas que se desvanecen en círculo. La malla es una textura y no `GridHelper` a propósito: las líneas que pasan por detrás de la cámara no se dibujan. Su radio se mantiene menor que la distancia de la cámara.
- Los materiales del GLB **se sustituyen**: `MeshStandardNodeMaterial` usando colores de vértice (convertidos sRGB→lineal) o, si no hay, color `--niebla`. Las texturas del GLB no se usan.
- Los `.glb` están comprimidos con **meshopt** (el loader usa `MeshoptDecoder`). Pipeline de conversión (manual, sin script en el repo): originales en `Modelos/` (FBX/OBJ) → glTF con `fbx2gltf`/`obj2gltf` → optimizar con `@gltf-transform/cli` + meshopt → `public/models/<id>.glb`.

### Añadir un modelo
1. Exportar el `.glb` optimizado a `public/models/<id>.glb`.
2. Imágenes maestras en `originales/img/mi-3d/<id>/` (`portada.png`, `<id>-1.jpg`, …) y `npm run protect` → se publican como `.webp`.
3. Añadir la entrada en `projects.js` usando los helpers `cover()` / `img()`.

## 6. Accesibilidad y voces

- [src/features/a11y/](src/features/a11y/): botón flotante + panel con opciones (texto grande, alto contraste, letra legible —Atkinson Hyperlegible, cargada desde Google Fonts solo al activarla—, sin animaciones, voz, velocidad). Las preferencias se guardan en `localStorage` (`nuria-a11y`) y se aplican como clases en `<html>`: `a11y-large`, `a11y-contrast`, `a11y-legible`, `a11y-calm`.
- **El panel y la voz solo están activos en la pestaña Ilustración** (se sincroniza con `body.theme-ilustracion`).
- Respeta siempre `prefers-reduced-motion` (`reduceMotion` en `shared/dom.js`) y la clase `a11y-calm` (`isCalm()`).
- Botón "Volver arriba" global.
- El logo «Nuria.3D» de la barra superior adopta la letra de los títulos de cada tema (El corto: `--font-corto`; Ilustración: Patrick Hand).

### «¿Por qué este libro?» (pestaña Ilustración)
- [src/features/ilustracion/why.js](src/features/ilustracion/why.js) + `why.css`. Contenido en `why` de `ilustracion/data.js` (`text: []` = pendiente; mientras esté vacío se muestra `soon`).
- Tres botones flotantes abajo: accesibilidad (izquierda), **«¿Por qué este libro?» (centro)**, volver arriba (derecha). Los tres solo existen en Ilustración (el central se sincroniza con `tabchange`).
- El botón central está medio escondido bajo el borde inferior (solo asoma la mitad, como el pájaro; sube un poco con hover/foco) y lleva un punto coral y una onda suave como llamada de atención; desaparecen cuando se abre la hoja por primera vez.
- De vez en cuando un pajarito (`public/img/libro-ilustrado/pajaro-asoma.gif`) se asoma desde el borde inferior de la pantalla —en una posición horizontal aleatoria que no tapa los botones de los extremos y mirando alternativamente a un lado y a otro (`.flip`)— y el botón se aparta: primero a los 15–25 s y después cada 70–110 s, como máximo 4 veces, y nunca después de haber abierto la hoja. No sale con reduced-motion/`a11y-calm`, con la pestaña del navegador oculta ni con lightbox, corto o panel abiertos. `?pajaro` en la URL lo adelanta a 1 s para pruebas.
- El GIF se carga una sola vez (fetch → Blob) y cada aparición usa una URL `blob:` nueva para que empiece desde el primer fotograma. Dura 90 × 80 ms = `BIRD_MS`; **si cambias la animación, actualiza `BIRD_MS`**.
- `pajaro-asoma.gif` (maestro en `originales/img/libro-ilustrado/`) es una versión recortada y reducida (480×161, ~205 KB; paleta reducida que fuerza los colores clave: coral, amarillo del pico, blanco y negro) del original `originales/fuentes/Pajaro.gif` (2175×1492, 1 MB, no publicado). Si se cambia el original, hay que regenerarla.
- Al pulsar el botón o el pájaro sube una hoja inferior (diálogo modal: `inert` en el resto, Escape/fondo/× cierran, el foco vuelve al botón) con la ilustración de Nuria y el texto.

### Locuciones pregrabadas (no TTS en el navegador)
- Los audios están en `public/audio/<voz>/<clipKey(texto)>.mp3`. Voces: `es-mujer`, `es-hombre`, `en-mujer`, `en-hombre` (definidas en [src/shared/voices.js](src/shared/voices.js)).
- El nombre del archivo es un **hash del texto exacto** → **si cambias cualquier texto locutable (aunque sea una coma), hay que regenerar su audio** con `npm run voices`. Si no, el botón mostrará "Este texto aún no tiene audio grabado".
- La lista de textos locutables está en [src/features/ilustracion/voice-texts.js](src/features/ilustracion/voice-texts.js); debe reflejar lo que leen los botones "Escuchar" y "Escuchar toda la sección". Si añades un texto locutable nuevo, añádelo ahí.
- El título en inglés *More Than Meets the Eye* dentro de un texto español se trocea y se locuta con voz inglesa (`splitTitle`).
- `npm run voices` solo crea los que faltan; requiere conexión (usa Microsoft Edge TTS vía `msedge-tts`). Los mp3 huérfanos de textos antiguos no se borran solos.

## 7. Reglas técnicas para agentes

1. **Idioma**: contenido y comentarios del código en **español**. Comentarios breves, explicando el *porqué*.
   - **Redacción de los textos visibles: nada de «palabra: explicación».** Nada de dos puntos para introducir una aclaración («Un vistazo rápido: entra en…»). Se reescribe como frase completa o con una conjunción («Un vistazo rápido a cada proyecto. Entra en…»). Excepciones: el texto del propio libro ilustrado (es la obra) y las audiodescripciones locutadas.
2. **Sin dependencias nuevas** ni frameworks salvo petición explícita. Vanilla JS + CSS.
3. **Datos separados de plantillas**: contenido en `data.js` / `shared/data/`. El CV y los proyectos 3D tienen una única fuente; Inicio reutiliza esos datos (no dupliques).
4. **Colores solo vía variables** de `palette.css`.
5. **Rutas relativas** a `public/` sin barra inicial (`img/...`), por el `base: './'`.
6. **Interacción por delegación + `data-*`** en vez de listeners por elemento cuando el patrón ya existe.
7. **Comunicación entre módulos por eventos** (`tabchange`), no imports cruzados entre features. Lo compartido va en `shared/`.
8. **Rendimiento**: carga diferida de lo pesado (`import()` para three.js, `loading="lazy"` en imágenes, vídeos de fondo pausados fuera de pantalla, `preload="none"` en el corto).
9. **Accesibilidad**: `alt` en imágenes con contenido, `aria-*` en controles, teclado (Escape cierra, flechas navegan), respetar reduced-motion/`a11y-calm`.
10. **Textos locutables** → regenerar audios (§6).
11. **No editar** `dist/` ni `node_modules/`. **No mover ni borrar** `Modelos/` ni `originales/` (maestros de la autora).
12. Ten en cuenta que el HTML se genera con `innerHTML` a partir de datos propios; no metas ahí contenido externo sin escapar.
13. No hay tests: tras cambios, verifica con `npm run dev` (y `npm run build` si tocas imports o config).
14. **Protección de la obra** (§8): imágenes y modelos nuevos siempre vía `originales/` + `npm run protect`; nunca quitar marca de agua, metadatos, avisos legales ni bloqueos de IA.

## 8. Protección de la obra y derechos de autor — OBLIGATORIO

Toda la obra publicada (imágenes, ilustraciones, fotogramas, vídeos, modelos 3D) es de Nuria Cervero Martínez y está protegida. **Ningún agente puede eliminar ni debilitar estas medidas.**

### Flujo de imágenes y modelos
- **Nunca** pongas una imagen o un `.glb` directamente en `public/img` o `public/models`. El maestro va en `originales/img/...` o `originales/models/...` (misma ruta relativa) y se ejecuta `npm run protect`, que escribe la versión publicada en `public/`.
- `npm run protect` ([scripts/protect-assets.mjs](scripts/protect-assets.mjs)):
  - **Imágenes** (jpg/jpeg/png/webp): se **reducen a un máximo de 1500 px en el lado largo** (nunca se amplían; protege frente a la impresión no autorizada: 1500 px a 300 ppp ≈ 12,7 cm), llevan **72 ppp** en el EXIF, y se publican **siempre como `.webp`** a calidad 92 (`smartSubsample`, alfa al 100 %; PSNR ≥ 43 dB, sin diferencia visible y ~10 veces menos peso). En el código, **todas las rutas de imagen terminan en `.webp`**, aunque el maestro sea PNG/JPG. Marca de agua `© Nuria Cervero` **pequeña y casi transparente en la esquina inferior derecha** (tamaño ≈2,2 % del lado menor, opacidad ≈0,24), y metadatos EXIF (Artist, Copyright) + XMP (dc:creator, dc:rights, xmpRights:Marked/Owner/UsageTerms, `plus:DataMining = DMI-PROHIBITED-EXCEPTSEARCHENGINEINDEXING`).
  - **Modelos .glb**: `asset.copyright` y `asset.extras` (autora, derechos, prohibición de minería/IA). Solo se reescribe el bloque JSON; la geometría meshopt no se recomprime.
  - **GIF y vídeos**: se copian sin cambios (sin marca visible).
  - **Favicon**: `public/favicon.ico` (48), `favicon-32.png`, `favicon-48.png` (Google pide múltiplos de 48), `favicon-192.png` y `apple-touch-icon.png` (180, fondo blanco) salen de `originales/img/Pipo.png` (el pajarito del libro). Se quita el fondo blanco exterior y se recorta; sin marca de agua (no se vería), con metadatos.
  - **Imagen para compartir** (`og:image` de `index.html`): `public/compartir.jpg`, 1200×630, recorte de los cinco niños de `originales/img/libro-ilustrado/Portada-principal.png` (constante `SHARE`). Va en JPG y en la raíz, fuera de `/img/`, porque `robots.txt` bloquea `/img/` y WhatsApp/redes no podrían leerla. Lleva la misma marca y metadatos.
  - Antes de generar, borra de `public/img` las versiones que va a regenerar (también PNG/JPG antiguos); lo que no tenga maestro no se borra.
  - Avisa (`⚠ Sin original protegido`) si en `public/` hay algo que no sale de `originales/`.
  - Es idempotente: parte siempre de los maestros, así que no acumula marcas.
- **No subas `MAX_PX` (1500) sin que lo pida la autora**: los originales a resolución completa nunca se publican.
- **Marca de agua: nunca grande ni centrada.** Solo la ligera de la esquina; su función es servir de prueba, no estorbar.
- **Obra ajena** (fotogramas de referentes de otros estudios): el archivo debe llamarse `ref-*`. Se publica **sin** marca ni metadatos de Nuria, porque no se le puede atribuir. Cítala siempre con su título y estudio.
- Textos de autoría y licencia: [scripts/rights.mjs](scripts/rights.mjs). Si cambian (p. ej. el año), actualiza también el pie y las `<meta>` de `index.html`, y vuelve a ejecutar `npm run protect`.

### En la web
- [src/core/protect.js](src/core/protect.js) + CSS en `base.css`: sin menú contextual, sin arrastre, sin pulsación larga (iOS/Android) sobre `img`, `video`, `canvas`, `svg` y el lightbox; los vídeos llevan `controlslist="nodownload"` y sin imagen en imagen. Las imágenes nuevas quedan cubiertas automáticamente.
- Limitación conocida: **no es posible impedir técnicamente la descarga desde las herramientas de desarrollo, la pestaña de red o una captura de pantalla**; todo lo que el navegador muestra ha sido descargado. No añadas trucos de «bloquear F12/inspeccionar»: no protegen y empeoran la accesibilidad. La protección efectiva es la marca de agua, los metadatos y la reserva legal.
- `index.html`: `<meta>` `author`, `copyright`, `rights`, `robots="noai, noimageai"`, `tdm-reservation="1"`, y el pie con el aviso legal: **prohibición explícita** del uso para entrenar IA y minería de textos y datos, con la oposición expresa del art. 4.3 Directiva (UE) 2019/790. Redáctalo siempre como prohibición clara; no uses solo «se reserva», que un lector no jurista puede entender al revés. Deben estar en el HTML estático (no generados por JS) para que los lean los rastreadores.
- `public/robots.txt`: bloquea los rastreadores de IA conocidos en todo el sitio, y a todos los buscadores en `/img/`, `/video/`, `/models/` y `/audio/` (la web sí se indexa). `public/.well-known/tdmrep.json` (protocolo TDMRep del W3C) y `public/ai.txt` refuerzan la reserva. Si se añaden rastreadores de IA nuevos, se añaden a la lista; nunca se quitan.
- `robots.txt`, `ai.txt` y `.well-known/` solo funcionan si la web se publica en la **raíz** del dominio.
- `package.json`: `license: UNLICENSED` y `private: true` (sin licencia libre). No lo cambies.

## 9. Reglas de diseño

_Pendiente. Se definirán cuando el diseño esté cerrado. Hasta entonces, mantén la coherencia con lo existente y no hagas rediseños no solicitados._
