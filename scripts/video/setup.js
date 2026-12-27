// Carga de modelos, luces y lienzo para grabar las escenas fuera de la web.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createStage, BUSINESSES } from '/lib/stage3d.js';

export { THREE, BUSINESSES, createStage };
const L = new GLTFLoader();
const T = new THREE.TextureLoader();

const nodes = async (f) => {
  const g = await L.loadAsync(f);
  const o = {};
  g.scene.traverse((x) => x.isMesh && (o[x.name] = x));
  return o;
};

export async function assets() {
  const [props, icons, logo] = await Promise.all(['props', 'icons', 'logo'].map((n) => nodes(`/public/3d/${n}.glb`)));
  const dioramas = await Promise.all(
    BUSINESSES.map(async (b) => {
      const o = await nodes(`/public/3d/${b.id}.glb`);
      return { geometry: o['diorama_' + b.id].geometry, texture: await T.loadAsync(`/public/3d/${b.id}.jpg`) };
    })
  );
  const screens = await Promise.all(
    BUSINESSES.map(async (b) => {
      const t = await T.loadAsync(`/public/3d/pantallas/${b.id}.webp`);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    })
  );
  return { dioramas, screens, props, icons, logo };
}

export function renderer(w, h) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1);
  r.setSize(w, h);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  return r;
}

// Las mismas luces que components/three/Experience.jsx
export function lights(scene, r) {
  scene.add(new THREE.AmbientLight('#fff', 0.35));
  const a = new THREE.DirectionalLight('#fff4e6', 1.6);
  a.position.set(-5, 6, 8);
  const b = new THREE.DirectionalLight('#8C8BFF', 1.2);
  b.position.set(6, -2, 3);
  scene.add(a, b);
  const e = new THREE.Scene();
  const lf = (col, i, p, s) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(...s), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    e.add(m);
  };
  lf('#fff', 3, [-4, 5, 6], [8, 4]);
  lf('#8C8BFF', 2.2, [6, 0, 4], [3, 8]);
  lf('#fff', 1.5, [0, -5, 5], [3, 3]);
  lf('#2a3a66', 0.6, [0, 0, -8], [20, 20]);
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(e, 0, 0.1, 100).texture;
}
