import * as THREE from 'three/webgpu';
import { vertexColor } from 'three/tsl';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export async function createViewer(canvas, { onStatus, onRenderer }) {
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
  // Vista única de frente: solo se puede girar el modelo sobre su eje vertical
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.minPolarAngle = controls.maxPolarAngle = Math.PI / 2;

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
    resetView();
    camera.near = dist / 100;
    camera.far = dist * 100;
    camera.updateProjectionMatrix();
  }

  function resetView() {
    if (!home) return;
    camera.position.set(0, 0, home.dist);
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
          else m.color.set(css('--platino'));
          o.material = m;
        }
      });
      scene.add(current);
      frame(model);
      intro = 0;
      onStatus?.('');
    } catch (e) {
      console.error(e);
      onStatus?.('No se pudo cargar el modelo');
    }
  }

  renderer.setAnimationLoop(() => {
    // Entrada: el modelo gira y aparece con un ligero zoom
    if (current && intro < 1) {
      intro = Math.min(1, intro + 0.02);
      const e = 1 - Math.pow(1 - intro, 3);
      current.scale.setScalar(0.85 + 0.15 * e);
      current.rotation.y = (1 - e) * -1.2;
    }
    controls.update();
    renderer.render(scene, camera);
  });

  return {
    load,
    resetView,
    setAutoRotate: (v) => {
      wantAuto = v;
      controls.autoRotate = v;
    },
  };
}
