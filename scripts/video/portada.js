// Portada en bucle: los objetos del día a día flotan desordenados, se ordenan en una rejilla,
// se funden en el logo y vuelven a empezar. Es la versión sin scroll de <Chaos/> y <Logo/>.
import { THREE } from './setup.js';

export const HERO_LOOP = 9;
const TAU = Math.PI * 2;
const TYPES = [
  { name: 'prop_postit', color: '#F6D860', n: 8 },
  { name: 'prop_paper', color: '#F2EAD3', n: 7 },
  { name: 'prop_ticket', color: '#FFFFFF', n: 5 },
  { name: 'prop_phone', color: '#1C2436', n: 4, rough: 0.25 },
  { name: 'prop_bubble', color: '#D9FDD3', n: 7 },
  { name: 'prop_envelope', color: '#E7E1D3', n: 5 },
  { name: 'prop_coin', color: '#E3B54F', n: 6, metal: 0.85, rough: 0.3 },
];
const EXPLODE = {
  left: { p: [-2.2, 1.3, -0.6], r: [0.7, -1.1, 0.5] },
  right: { p: [2.4, -1.5, -1.4], r: [-0.9, 0.8, -0.4] },
  short: { p: [-1.9, -1.8, 0.4], r: [0.5, 0.9, -0.7] },
  accent: { p: [2.3, 1.9, 0.6], r: [-0.6, -0.9, 0.9] },
};
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const rand = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

export function createHero({ props, logo }) {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);
  const ceramic = new THREE.MeshPhysicalMaterial({ color: '#EEEEE8', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.25 });
  const accent = new THREE.MeshPhysicalMaterial({ color: '#4B4AE4', emissive: '#4B4AE4', emissiveIntensity: 0.6, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 });
  const ids = ['left', 'right', 'short', 'accent'];
  const pieces = ids.map((id) => {
    const n = logo['piece_' + id];
    const m = new THREE.Mesh(n.geometry, id === 'accent' ? accent : ceramic);
    m.userData = { b: n.position.clone(), e: EXPLODE[id] };
    g.add(m);
    return m;
  });
  const r = rand(42);
  const total = TYPES.reduce((a, b) => a + b.n, 0);
  const cols = 6;
  const order = Array.from({ length: total }, (_, i) => i).sort(() => r() - 0.5);
  let k = 0;
  const slate = new THREE.Color('#26324D');
  const indigo = new THREE.Color('#4B4AE4');
  const items = TYPES.flatMap((tp) =>
    Array.from({ length: tp.n }, () => {
      const m = new THREE.Mesh(props[tp.name].geometry, new THREE.MeshStandardMaterial({ color: tp.color, roughness: tp.rough ?? 0.65, metalness: tp.metal ?? 0, envMapIntensity: 0.9 }));
      const slot = order[k++];
      root.add(m);
      return {
        m, c: new THREE.Color(tp.color),
        sx: r() * 2 - 1, sy: r() * 2 - 1, sz: -4 + r() * 6,
        rx: r() * TAU, ry: r() * TAU, rz: r() * TAU,
        spin: r() < 0.5 ? 1 : -1, spin2: Math.round(r() * 2 - 1), phase: r() * TAU,
        gx: (slot % cols) - (cols - 1) / 2, gy: Math.floor(slot / cols) - (Math.ceil(total / cols) - 1) / 2,
        delay: r() * 0.25, hi: r() < 0.2, s: 0.85 + r() * 0.5,
      };
    })
  );
  const qTo = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
  const q = new THREE.Quaternion();
  const eu = new THREE.Euler();

  return {
    root,
    update(t, { w, h, cx, cy, fit }) {
      const a = (t / HERO_LOOP) * TAU;
      // 0 = caos, 1 = logo montado
      const p = smooth(1.5, 4.9, t) - smooth(7.7, 9, t);
      const back = t > 7.7;
      const asm = back ? smooth(0, 1, p) : smooth(0.12, 0.85, p);
      g.position.set(cx, cy, 0);
      g.scale.setScalar(fit);
      g.rotation.set(0.06, -0.32 + (1 - asm) * 0.4 + Math.sin(a * 2) * 0.12, 0);
      accent.emissiveIntensity = 0.6 + Math.exp(-Math.pow((t - 4.9) / 0.35, 2)) * 2.4;
      const loose = 1 - asm;
      pieces.forEach((m) => {
        const { b, e } = m.userData;
        const fl = Math.sin(a * 2 + e.p[0]) * 0.12 * loose;
        m.position.set(b.x + e.p[0] * loose, b.y + e.p[1] * loose + fl, b.z + e.p[2] * loose);
        m.rotation.set(e.r[0] * loose + fl, e.r[1] * loose, e.r[2] * loose);
        m.scale.setScalar(1 - 0.3 * loose);
      });
      const sp = Math.min(0.66, w / 6.6);
      items.forEach((it) => {
        const o = smooth(it.delay, it.delay + 0.45, p);
        const ab = smooth(0.7 + it.delay * 0.3, 0.92 + it.delay * 0.3, p);
        const px = it.sx * (w / 2) * 1.1;
        const py = it.sy * (h / 2) * 1.02 + Math.sin(a * 2 + it.phase) * 0.22;
        let x = px + (cx + it.gx * sp - px) * o;
        let y = py + (cy + it.gy * sp * 0.86 - py) * o;
        let z = it.sz + (-2.4 - it.sz) * o;
        x += (cx - x) * ab;
        y += (cy - y) * ab;
        z += (0 - z) * ab;
        it.m.position.set(x, y, z);
        eu.set(it.rx + a * it.spin, it.ry + a * it.spin2, it.rz);
        it.m.quaternion.slerpQuaternions(q.setFromEuler(eu), qTo, o);
        const s = it.s * (1 - o * 0.35) * (1 - ab);
        it.m.visible = s > 0.01;
        it.m.scale.setScalar(Math.max(s, 0.001));
        it.m.material.color.copy(it.c).lerp(it.hi ? indigo : slate, smooth(0.3, 1, o));
      });
    },
  };
}
