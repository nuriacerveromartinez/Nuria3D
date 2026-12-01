# Portfolio de Nuria Cervero Martínez

Portfolio web de **Nuria Cervero Martínez**, animadora y modeladora 3D. Es una web de una sola página con cinco pestañas:

| Pestaña | Qué muestra |
|---|---|
| **Inicio** | Presentación, resumen de trabajos y contacto |
| **Mi 3D** | Visor 3D interactivo de sus modelos (props de videojuegos y series) |
| **El corto** | Making of de su cortometraje *The Taste of Memories* (TFG U-tad 2026) |
| **Ilustración** | Su libro ilustrado *More Than Meets the Eye*: personajes, libro que pasa páginas, láminas, locución y opciones de accesibilidad |
| **Sobre mí** | Currículum completo, imprimible como PDF |

> © 2026 Nuria Cervero Martínez. **Todos los derechos reservados.** El código y, sobre todo, la obra (imágenes, ilustraciones, vídeos, modelos 3D) no tienen licencia libre. Lee [Derechos y protección de la obra](#derechos-y-protección-de-la-obra) antes de tocar ningún archivo de imagen.

---

## Puesta en marcha

Requisitos: **Node.js 20 o superior** (desarrollado con Node 24).

```bash
npm install
npm run dev        # abre http://localhost:5173
```

| Comando | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera la web final en `dist/` |
| `npm run preview` | Sirve `dist/` para revisarla antes de publicar |
| `npm run protect` | Graba la marca de agua y los metadatos de autoría en imágenes y modelos (`originales/` → `public/`) |
| `npm run voices` | Genera los audios de locución que falten (necesita conexión) |

No hay tests automáticos: después de cualquier cambio, revísalo con `npm run dev` y comprueba que `npm run build` termina sin errores.

## Cómo está hecho

- **Vite** + **JavaScript sin framework** (módulos ES) + CSS normal. Ni React ni TypeScript.
- **three.js** solo para el visor 3D, y se descarga únicamente al abrir esa pestaña.
- Cada pestaña es una carpeta en `src/features/` que genera su HTML a partir de un archivo de datos (`data.js`). **Para cambiar textos o listas, se toca el `data.js`, no las plantillas.**
- Los colores están todos en `src/styles/palette.css`.

```
index.html          esqueleto de la página (barra, portada, pestañas, pie con el aviso legal)
src/
  core/             navegación entre pestañas, visor de imágenes, reproductor, efectos de scroll, protección
  shared/           utilidades y datos compartidos (CV, lista de modelos 3D)
  features/         una carpeta por pestaña: home, mi-3d, corto, ilustracion, cv, a11y
  styles/           paleta de colores y estilos generales
public/             lo que se publica tal cual: img, models, video, audio, robots.txt…
scripts/            protección de imágenes y generación de voces
originales/         ⚠ imágenes y modelos SIN marca de agua (no se publican ni se suben al repo)
Modelos/            ⚠ archivos de trabajo de Nuria (fbx/obj/stl, 1,6 GB; no se suben al repo)
```

La documentación técnica completa (arquitectura, convenciones y reglas) está en **[AGENTS.md](AGENTS.md)**. Léela antes de hacer cambios de cierta entidad; vale igual para personas que para asistentes de IA.

## Tareas habituales

**Añadir o cambiar una imagen**
1. Copia el archivo a `originales/img/...`, en la misma ruta en la que debe publicarse.
2. Ejecuta `npm run protect`. Crea la versión publicada en `public/img/...` con la marca de agua y los metadatos.
3. Enlázala desde el `data.js` correspondiente con la ruta relativa (`img/...`, sin `/` inicial).

**Añadir un modelo 3D** → exporta un `.glb` optimizado a `originales/models/`, ejecuta `npm run protect` y añade su entrada en `src/shared/data/projects.js`. Detalles en AGENTS.md §5.

**Cambiar un texto de la pestaña Ilustración** → si ese texto se puede escuchar con el botón «Escuchar», ejecuta después `npm run voices`. Cada audio está asociado al texto exacto, así que si cambia una sola coma deja de encontrarse.

**Cambiar el CV** → `src/shared/data/cv.js`. Inicio reutiliza esos mismos datos.

## Derechos y protección de la obra

Toda la obra es de Nuria, salvo los fotogramas de películas de referencia (archivos `ref-*`), que se citan con su estudio. **No elimines ni debilites ninguna de estas medidas:**

- **Tamaño limitado**: las imágenes se publican con un máximo de 1500 px en el lado largo y 72 ppp, en WebP. Los originales a resolución completa nunca se publican.
- **Marca de agua** pequeña y casi transparente en la esquina inferior derecha de cada imagen. Nunca grande ni centrada.
- **Metadatos de autoría** (EXIF/XMP en imágenes, `asset.copyright` en modelos), con la prohibición expresa de usarlas para minería de datos y entrenamiento de IA.
- **Aviso legal** en el pie de la web y etiquetas `<meta>` en `index.html`.
- **`robots.txt`, `ai.txt` y `.well-known/tdmrep.json`** en `public/`: bloquean los rastreadores de IA y reservan los derechos.
- **Bloqueo del clic derecho, el arrastre y la pulsación larga** sobre imágenes y vídeos.

Nunca pongas imágenes directamente en `public/img`; siempre pasan por `originales/` y `npm run protect`. Todo el detalle está en AGENTS.md §8.

## Publicación (GitHub Pages con dominio propio)

La web es estática: se publica el contenido de `dist/`.

1. **El repositorio no debe contener `originales/` ni `Modelos/`** (ya están en `.gitignore`). `originales/` son las imágenes sin marca de agua, y `Modelos/` tiene archivos de más de 100 MB, que GitHub rechaza. Guarda una copia de seguridad de ambas carpetas fuera de GitHub (disco externo o nube privada).
2. El dominio es **nuriacervero.com** y ya está en `public/CNAME`, que Vite copia a `dist/`. No lo borres.
3. En el repositorio, ve a *Settings → Pages → Source* y elige **GitHub Actions**. El flujo [.github/workflows/deploy.yml](.github/workflows/deploy.yml) ya está preparado: con cada `push` a `main` instala, compila y publica `dist/`. No hace falta Docker ni servidor. Instala con `--ignore-scripts` porque `msedge-tts` trae un script de instalación que exige pnpm.
4. En el proveedor del dominio, configura los DNS que indica la [documentación de GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site). Después activa **Enforce HTTPS**.
5. Tras publicar, comprueba que se abren `https://nuriacervero.com/robots.txt`, `/ai.txt` y `/.well-known/tdmrep.json`. Solo funcionan si la web está en la raíz del dominio.

## Contacto

Nuria Cervero Martínez · [ArtStation](https://nuriacervero.artstation.com/) · [LinkedIn](https://www.linkedin.com/in/nuria-cervero-martinez-305bb0396)
