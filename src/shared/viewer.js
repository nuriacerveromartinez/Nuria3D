import * as THREE from 'three/webgpu';
import { vertexColor } from 'three/tsl';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// Visor compartido por Mi 3D y por la portada de Inicio. Se importa siempre con import() para no meter three.js en el bundle inicial.
// interactive: false → solo gira solo (en táctil, arrastrar sobre el lienzo bloquearía el scroll de la página)
export async function createViewer(canvas, { onStatus, onRenderer, interactive = true } = {}) {
  // WebGPURenderer usa WebGPU si existe y cae a WebGL2 automáticamente
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: true, alpha: true });
  await renderer.init();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  onRenderer?.(renderer.backend?.isWebGPUBackend ? 'WebGPU' : 'WebGL');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.6;
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 5);
  scene.add(key);
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const rim = new THREE.DirectionalLight(new THREE.Color(css('--pacific')), 1.6);
  rim.position.set(-4, 2, -3);
  scene.add(rim);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.2;
  // Vista única de frente: solo se puede girar el modelo sobre su eje vertical.
  // La cámara queda un poco por encima (ELEV) para que la malla del suelo se vea en perspectiva y no de canto.
  controls.enableZoom = false;
  controls.enablePan = false;
  const ELEV = 0.2; // ≈ 11°
  controls.minPolarAngle = controls.maxPolarAngle = Math.PI / 2 - ELEV;
  if (!interactive) {
    controls.enabled = false;
    canvas.style.touchAction = '';
  }

  // Suelo: malla tipo visor 3D + sombra de contacto, para dar profundidad y que el modelo no flote.
  // Ambas se dibujan una vez en un canvas y se escalan al tamaño de cada modelo.
  // La malla es una textura (no líneas): las líneas que pasan por detrás de la cámara no se dibujan,
  // y así además se desvanece en círculo, sin bordes.
  let ground = null;
  const CELLS = 18; // celdas de lado a lado; como la distancia de cámara es proporcional al modelo, la densidad es constante

  const canvasTex = (px, draw) => {
    const c = Object.assign(document.createElement('canvas'), { width: px, height: px });
    draw(c.getContext('2d'), px);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8; // nitidez de las líneas vistas en ángulo
    return t;
  };

  // Desvanecido circular: un solo color que pierde opacidad hacia el borde (no es un degradado entre colores)
  const fadeOut = (g, px, from) => {
    const m = g.createRadialGradient(px / 2, px / 2, 0, px / 2, px / 2, px / 2);
    m.addColorStop(0, 'rgba(0,0,0,1)');
    m.addColorStop(from, 'rgba(0,0,0,1)');
    m.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-in';
    g.fillStyle = m;
    g.fillRect(0, 0, px, px);
  };

  const gridTex = canvasTex(2048, (g, px) => {
    g.strokeStyle = `rgba(${css('--pacific-rgb')}, .5)`;
    g.lineWidth = 3;
    const step = px / CELLS;
    g.beginPath();
    for (let i = 0; i <= CELLS; i++) {
      const p = Math.round(i * step) + 0.5;
      g.moveTo(p, 0); g.lineTo(p, px);
      g.moveTo(0, p); g.lineTo(px, p);
    }
    g.stroke();
    fadeOut(g, px, 0.25);
  });

  // Sombra de contacto: --negro que se desvanece
  const shadowTex = canvasTex(128, (g, px) => {
    g.fillStyle = `rgba(${css('--negro-rgb')}, .55)`;
    g.fillRect(0, 0, px, px);
    fadeOut(g, px, 0);
  });

  const flat = (map, scale, y) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.scale.set(scale, scale, 1);
    m.position.y = y;
    return m;
  };

  function buildGround(size, dist) {
    if (ground) {
      scene.remove(ground);
      ground.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
    }
    const maxDim = Math.max(size.x, size.y, size.z);
    ground = new THREE.Group();
    ground.position.y = -size.y / 2; // a ras de la base del modelo

    // Radio de la malla algo menor que la distancia horizontal de la cámara: así nunca queda por detrás de ella
    const radius = dist * Math.cos(ELEV) * 0.9;
    ground.add(flat(gridTex, radius * 2, 0));
    ground.add(flat(shadowTex, Math.max(size.x, size.z) * 1.6, maxDim * 0.002)); // un pelo por encima, para que no parpadee

    scene.add(ground);
  }

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  let current = null;
  let home = null;
  let intro = 1;

  // Auto-rotación en pausa mientras se arrastra; se reanuda a los segundos
  let wantAuto = true;
  let resume;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
    clearTimeout(resume);
  });
  controls.addEventListener('end', () => {
    clearTimeout(resume);
    resume = setTimeout(() => (controls.autoRotate = wantAuto), 2500);
  });

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();

  function frame(object) {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    object.position.sub(center);
    const dist = (Math.max(size.x, size.y, size.z) / 2 / Math.tan((camera.fov * Math.PI) / 360)) * 1.5;
    home = { dist };
    buildGround(size, dist);
    resetView();
    camera.near = dist / 100;
    camera.far = dist * 100;
    camera.updateProjectionMatrix();
  }

  function resetView() {
    if (!home) return;
    camera.position.set(0, Math.sin(ELEV) * home.dist, Math.cos(ELEV) * home.dist);
    controls.target.set(0, 0, 0);
    controls.update();
  }

  async function load(url) {
    onStatus?.('Cargando modelo…');
    if (current) {
      scene.remove(current);
      current.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      current = null;
    }
    try {
      const gltf = await loader.loadAsync(url);
      const model = gltf.scene;
      current = new THREE.Group();
      current.add(model);
      model.traverse((o) => {
        if (o.isMesh) {
          const hasColor = !!o.geometry.attributes.color;
          const m = new THREE.MeshStandardNodeMaterial({ roughness: 0.5, metalness: 0.1 });
          // Los colores de vértice del FBX están en sRGB; hay que pasarlos a lineal
          if (hasColor) m.colorNode = vertexColor().rgb.pow(2.2);
          else m.color.set(css('--niebla'));
          o.material = m;
        }
      });
      scene.add(current);
      frame(model);
      intro = 0;
      onStatus?.('');
      return true;
    } catch (e) {
      console.error(e);
      onStatus?.('No se pudo cargar el modelo');
      return false;
    }
  }

  const loop = () => {
    // Entrada: el modelo gira y aparece con un ligero zoom
    if (current && intro < 1) {
      intro = Math.min(1, intro + 0.02);
      const e = 1 - Math.pow(1 - intro, 3);
      current.scale.setScalar(0.85 + 0.15 * e);
      current.rotation.y = (1 - e) * -1.2;
    }
    controls.update();
    renderer.render(scene, camera);
  };
  renderer.setAnimationLoop(loop);

  return {
    load,
    resetView,
    // Detener el bucle cuando el lienzo no se ve ahorra GPU y batería
    pause: () => renderer.setAnimationLoop(null),
    play: () => renderer.setAnimationLoop(loop),
    setAutoRotate: (v) => {
      wantAuto = v;
      controls.autoRotate = v;
    },
  };
}
