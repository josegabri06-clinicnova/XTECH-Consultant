'use client';

// Escena 3D de toda la home: un único lienzo fijo detrás del contenido.
// Los modelos salen de Blender (carpeta /blender → public/3d). Cada objeto se coloca sobre
// un "ancla" del HTML (un div vacío en cada sección), así el diseño responsive lo decide el CSS
// y la escena solo sigue a esos huecos mientras haces scroll.

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, PerformanceMonitor, useGLTF, useTexture } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { easing } from 'maath';
import { store, subscribe, emit } from '../../lib/scene-store';

const BRAND = {
  ceramic: '#EEEEE8',
  indigo: '#4B4AE4',
  indigoLight: '#8C8BFF',
  slate: '#26324D',
};

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// --------------------------------------------------------------------------- anclas

const tmpRect = { x: 0, y: 0, w: 0, h: 0, d: 99 };

// Centro y tamaño de un elemento del DOM en unidades del mundo (plano z = 0).
function readAnchor(name, viewport, out = tmpRect) {
  const el = store.anchors[name];
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const W = window.innerWidth;
  const H = window.innerHeight;
  out.x = ((r.left + r.width / 2) / W - 0.5) * viewport.width;
  out.y = -((r.top + r.height / 2) / H - 0.5) * viewport.height;
  out.w = (r.width / W) * viewport.width;
  out.h = (r.height / H) * viewport.height;
  out.d = (r.top + r.height / 2 - H / 2) / H; // distancia vertical al centro, en pantallas
  out.scale = parseFloat(el.dataset.scale || '1');
  return out;
}

// Elige a qué ancla sigue un objeto: la más cercana que esté a menos de una pantalla.
// Si no hay ninguna cerca, sigue con la anterior (que ya está fuera de la vista).
function useAnchorFollower(names) {
  const current = useRef(null);
  const a = useRef({ x: 0, y: 0, w: 1, h: 1, d: 99, scale: 1 });
  return (viewport, filter) => {
    let best = null;
    let bestD = 1.05;
    for (const n of names) {
      if (filter && !filter(n)) continue;
      const r = readAnchor(n, viewport, {});
      if (r && Math.abs(r.d) < bestD) {
        bestD = Math.abs(r.d);
        best = n;
      }
    }
    let switched = false;
    if (best && best !== current.current) {
      switched = current.current !== null;
      current.current = best;
    }
    if (!current.current) current.current = names[0];
    const r = readAnchor(current.current, viewport, a.current);
    return { name: current.current, rect: r, near: bestD < 1.05 && best === current.current, switched };
  };
}

// Si el objetivo está muy lejos (otra sección), salta en vez de cruzar la pantalla volando.
function followTo(obj, x, y, z, dt, smoothTime, viewport) {
  const dx = x - obj.position.x;
  const dy = y - obj.position.y;
  if (Math.hypot(dx, dy) > viewport.height * 1.4) obj.position.set(x, y, z);
  else easing.damp3(obj.position, [x, y, z], smoothTime, dt);
}

// --------------------------------------------------------------------------- logo

const EXPLODE = {
  left: { p: [-2.2, 1.3, -0.6], r: [0.7, -1.1, 0.5] },
  right: { p: [2.4, -1.5, -1.4], r: [-0.9, 0.8, -0.4] },
  short: { p: [-1.9, -1.8, 0.4], r: [0.5, 0.9, -0.7] },
  accent: { p: [2.3, 1.9, 0.6], r: [-0.6, -0.9, 0.9] },
};

function Logo() {
  const { nodes } = useGLTF('/3d/logo.glb');
  const group = useRef();
  const pieces = useRef({});
  const follow = useAnchorFollower(['hero', 'services', 'contact']);
  const firstFrame = useRef(true);

  const materials = useMemo(
    () => ({
      ceramic: new THREE.MeshPhysicalMaterial({
        color: BRAND.ceramic,
        roughness: 0.28,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.25,
      }),
      accent: new THREE.MeshPhysicalMaterial({
        color: BRAND.indigo,
        emissive: BRAND.indigo,
        emissiveIntensity: 0.6,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.1,
      }),
    }),
    []
  );

  const ids = ['left', 'right', 'short', 'accent'];
  const base = useMemo(() => {
    const b = {};
    ids.forEach((id) => (b[id] = nodes['piece_' + id].position.clone()));
    return b;
  }, [nodes]);

  useFrame((state, dt) => {
    const { viewport, clock } = state;
    const t = clock.elapsedTime;
    const g = group.current;
    const { name, rect } = follow(viewport);
    if (!rect) return;

    // Tamaño: el símbolo mide 4.2 × 3.55 unidades. Se ajusta al hueco de su ancla.
    const fit = Math.min(rect.w / 4.6, rect.h / 3.9) * rect.scale;
    let assembled = 1;
    let rotY = 0;
    let rotX = 0;
    let glow = 0.6;
    let breathe = 0;

    if (name === 'hero') {
      assembled = store.reduced ? 1 : smooth(0.12, 0.78, store.hero);
      rotY = -0.32 + (1 - assembled) * 0.4;
      rotX = 0.06;
      glow = 0.6 + Math.exp(-Math.pow((store.hero - 0.86) / 0.07, 2)) * 3.2;
    } else if (name === 'services') {
      rotY = store.reduced ? -0.3 : Math.sin(t * 0.25) * 0.45 - 0.2;
      rotX = 0.12;
      glow = 1.0;
      breathe = 0.04;
    } else {
      rotY = 0.28;
      rotX = 0.05;
      glow = 1.2 + Math.sin(t * 2) * 0.5;
      breathe = 0.07;
    }

    const px = store.pointer.x;
    const py = store.pointer.y;
    if (firstFrame.current) {
      g.position.set(rect.x, rect.y, 0);
      g.scale.setScalar(fit);
    }
    followTo(g, rect.x, rect.y, 0, dt, 0.28, viewport);
    easing.damp3(g.scale, [fit, fit, fit], 0.35, dt);
    easing.dampE(g.rotation, [rotX - py * 0.18, rotY + px * 0.32, 0], 0.4, dt);
    easing.damp(materials.accent, 'emissiveIntensity', glow, 0.15, dt);

    // Piezas: del caos (separadas y giradas) a su sitio en la X.
    const loose = 1 - assembled;
    for (const id of ids) {
      const m = pieces.current[id];
      if (!m) continue;
      const e = EXPLODE[id];
      const wob = store.reduced ? 0 : 1;
      const float = Math.sin(t * 0.8 + e.p[0]) * 0.12 * loose * wob;
      const b = base[id];
      const k = loose + breathe * (0.5 + 0.5 * Math.sin(t * 1.3 + e.p[1])) * wob;
      m.position.set(b.x + e.p[0] * k, b.y + e.p[1] * k + float, b.z + e.p[2] * k);
      m.rotation.set(e.r[0] * loose + float, e.r[1] * loose, e.r[2] * loose);
      m.scale.setScalar(1 - 0.3 * loose);
    }

    if (firstFrame.current) {
      firstFrame.current = false;
      store.ready = true;
      emit('ready');
    }
  });

  return (
    <group ref={group}>
      {ids.map((id) => (
        <mesh
          key={id}
          ref={(m) => (pieces.current[id] = m)}
          geometry={nodes['piece_' + id].geometry}
          material={id === 'accent' ? materials.accent : materials.ceramic}
          position={base[id]}
        />
      ))}
    </group>
  );
}

// --------------------------------------------------------------------------- caos de la portada

const PROP_TYPES = [
  { name: 'prop_postit', color: '#F6D860', n: 10 },
  { name: 'prop_paper', color: '#F2EAD3', n: 8 },
  { name: 'prop_ticket', color: '#FFFFFF', n: 6 },
  { name: 'prop_phone', color: '#1C2436', n: 5, rough: 0.25 },
  { name: 'prop_bubble', color: '#D9FDD3', n: 7 },
  { name: 'prop_envelope', color: '#E7E1D3', n: 6 },
  { name: 'prop_coin', color: '#E3B54F', n: 6, metal: 0.85, rough: 0.3 },
];

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Chaos({ density = 1 }) {
  const { nodes } = useGLTF('/3d/props.glb');
  const refs = useRef([]);
  const follow = useAnchorFollower(['hero']);

  const data = useMemo(() => {
    const r = rand(42);
    const types = PROP_TYPES.map((tp) => ({ ...tp, n: Math.max(2, Math.round(tp.n * density)) }));
    const total = types.reduce((a, b) => a + b.n, 0);
    const cols = Math.ceil(Math.sqrt(total * 1.6));
    let k = 0;
    const order = Array.from({ length: total }, (_, i) => i).sort(() => r() - 0.5);
    return types.map((tp) => {
      const items = Array.from({ length: tp.n }, () => {
        const slot = order[k++];
        const gx = (slot % cols) - (cols - 1) / 2;
        const gy = Math.floor(slot / cols) - (Math.ceil(total / cols) - 1) / 2;
        return {
          sx: r() * 2 - 1,
          sy: r() * 2 - 1,
          sz: -4 + r() * 6,
          rx: r() * Math.PI * 2,
          ry: r() * Math.PI * 2,
          rz: r() * Math.PI * 2,
          spin: (r() - 0.5) * 0.6,
          phase: r() * 10,
          gx,
          gy,
          delay: r() * 0.3,
          highlight: r() < 0.18,
          scale: 0.85 + r() * 0.5,
        };
      });
      return { ...tp, items };
    });
  }, [density]);

  const mats = useMemo(
    () =>
      data.map(
        (tp) =>
          new THREE.MeshStandardMaterial({
            color: '#ffffff',
            roughness: tp.rough ?? 0.65,
            metalness: tp.metal ?? 0,
            envMapIntensity: 0.9,
          })
      ),
    [data]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const cA = useMemo(() => new THREE.Color(), []);
  const cB = useMemo(() => new THREE.Color(), []);
  const slate = useMemo(() => new THREE.Color(BRAND.slate), []);
  const indigo = useMemo(() => new THREE.Color(BRAND.indigo), []);
  const qFrom = useMemo(() => new THREE.Quaternion(), []);
  const qTo = useMemo(() => new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), []);
  const eul = useMemo(() => new THREE.Euler(), []);

  useFrame((state) => {
    const { viewport, clock } = state;
    const t = clock.elapsedTime;
    const h = store.reduced ? 1 : store.hero;
    const visible = h < 0.995 && store.heroExit < 0.99;
    const { rect } = follow(viewport);
    const cx = rect ? rect.x : 0;
    const cy = rect ? rect.y : 0;
    const exitY = store.heroExit * viewport.height;
    const W = viewport.width / 2;
    const H = viewport.height / 2;
    const spacing = Math.min(0.72, (rect ? rect.w : 6) / 9);

    data.forEach((tp, ti) => {
      const mesh = refs.current[ti];
      if (!mesh) return;
      mesh.visible = visible;
      if (!visible) return;
      tp.items.forEach((it, i) => {
        const o = smooth(it.delay, it.delay + 0.42, h); // ordenarse en la rejilla
        const ab = smooth(0.72 + it.delay * 0.25, 0.9 + it.delay * 0.25, h); // absorberse en el logo
        const fl = Math.sin(t * 0.6 + it.phase) * 0.25;
        // posición de caos (repartida por toda la pantalla, con un poco más de margen)
        const px = it.sx * W * 1.08 + store.pointer.x * (it.sz + 4) * 0.08;
        const py = it.sy * H * 1.05 + fl + store.pointer.y * (it.sz + 4) * 0.06;
        // posición ordenada (rejilla detrás del logo)
        const gx = cx + it.gx * spacing;
        const gy = cy + it.gy * spacing * 0.82;
        let x = px + (gx - px) * o;
        let y = py + (gy - py) * o;
        let z = it.sz + (-2.4 - it.sz) * o;
        x += (cx - x) * ab;
        y += (cy - y) * ab;
        z += (0 - z) * ab;
        dummy.position.set(x, y + exitY, z);
        eul.set(it.rx + t * it.spin, it.ry + t * it.spin * 0.7, it.rz);
        qFrom.setFromEuler(eul);
        dummy.quaternion.slerpQuaternions(qFrom, qTo, o);
        const s = it.scale * (1 - o * 0.35) * (1 - ab);
        dummy.scale.setScalar(Math.max(s, 0.0001));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        cA.set(tp.color);
        cB.copy(it.highlight ? indigo : slate);
        cA.lerp(cB, smooth(0.3, 1, o));
        mesh.setColorAt(i, cA);
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
  });

  return data.map((tp, ti) => (
    <instancedMesh
      key={tp.name}
      ref={(m) => (refs.current[ti] = m)}
      args={[nodes[tp.name].geometry, mats[ti], tp.items.length]}
      frustumCulled={false}
    />
  ));
}

// --------------------------------------------------------------------------- dioramas (luz horneada en Blender)

// Qué maqueta aparece en cada ancla y cuándo.
const DIORAMAS = [
  { id: 'hotel', story: 0, project: 'stayra' },
  { id: 'clinica', story: 1, project: 'clinicnova' },
  { id: 'restaurante', story: 2, project: null },
  { id: 'apartamentos', story: null, project: '4stancias' },
];

function Diorama({ id, story, project }) {
  const { nodes } = useGLTF(`/3d/${id}.glb`);
  const tex = useTexture(`/3d/${id}.jpg`);
  const group = useRef();
  const inner = useRef();
  const appear = useRef({ v: 0 });
  const follow = useAnchorFollower(['story', 'projects']);
  const material = useMemo(() => {
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  }, [tex]);
  const geometry = nodes['diorama_' + id].geometry;

  useFrame((state, dt) => {
    const { viewport, clock } = state;
    const { name, rect, near } = follow(viewport, (n) => (n === 'story' ? story !== null : project !== null));
    const g = group.current;
    if (!rect) return;
    const wanted =
      near && ((name === 'story' && store.chapter === story) || (name === 'projects' && store.activeProject === project));
    easing.damp(appear.current, 'v', wanted ? 1 : 0, wanted ? 0.45 : 0.25, dt);
    const a = appear.current.v;
    g.visible = a > 0.01;
    if (!g.visible) {
      g.position.set(rect.x, rect.y, 0);
      return;
    }
    // La maqueta (base de 4.4 con edificios) ocupa unas 6.4 × 5.4 unidades en esta vista.
    const fit = Math.min(rect.w / 7.0, rect.h / 5.8) * rect.scale;
    followTo(g, rect.x, rect.y, 0, dt, 0.2, viewport);
    g.scale.setScalar(fit * (0.6 + 0.4 * a));
    const t = clock.elapsedTime;
    const turn =
      name === 'story' ? (store.story * 3 - store.chapter - 0.5) * 0.5 : store.reduced ? 0 : Math.sin(t * 0.2) * 0.35;
    inner.current.rotation.set(
      0.42 - store.pointer.y * 0.06,
      -Math.PI / 4 + turn + store.pointer.x * 0.2 + (1 - a) * 1.6,
      0
    );
    inner.current.position.y = -0.9 - (1 - a) * 1.2;
    material.opacity = a;
    material.transparent = a < 0.999;
  });

  return (
    <group ref={group} visible={false}>
      <group ref={inner}>
        <mesh geometry={geometry} material={material} />
      </group>
    </group>
  );
}

// --------------------------------------------------------------------------- iconos de servicios

const ICONS = ['auto', 'data', 'soft', 'crm', 'route']; // mismo orden que lib/content.js → services
const ICON_BASE_ROT = {
  auto: [Math.PI / 2, 0, 0],
  data: [0, -0.5, 0],
  soft: [0.4, 0.5, 0],
  crm: [0.3, 0, 0],
  route: [0, 0, 0],
};

function ServiceIcons() {
  const { nodes } = useGLTF('/3d/icons.glb');
  const group = useRef();
  const items = useRef([]);
  const ring = useRef({ a: 0 });
  const follow = useAnchorFollower(['services']);
  const mats = useMemo(
    () => ({
      main: new THREE.MeshPhysicalMaterial({ color: BRAND.ceramic, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 }),
      accent: ICONS.map(
        () =>
          new THREE.MeshPhysicalMaterial({
            color: BRAND.indigo,
            emissive: BRAND.indigo,
            emissiveIntensity: 0.5,
            roughness: 0.2,
            clearcoat: 1,
          })
      ),
    }),
    []
  );

  useFrame((state, dt) => {
    const { viewport, clock } = state;
    const { rect, near } = follow(viewport);
    const g = group.current;
    if (!rect) return;
    g.visible = near || Math.abs(rect.d) < 1.2;
    if (!g.visible) return;
    const fit = Math.min(rect.w / 4.6, rect.h / 3.9);
    followTo(g, rect.x, rect.y, 0, dt, 0.25, viewport);
    g.scale.setScalar(fit);
    const t = clock.elapsedTime;
    const n = ICONS.length;
    const active = store.activeService;
    // El anillo gira para traer delante el servicio activo.
    const target = -((active < 0 ? 0 : active) / n) * Math.PI * 2;
    let cur = ring.current.a;
    let diff = target - cur;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    easing.damp(ring.current, 'a', cur + diff, 0.5, dt);
    const R = 2.6;
    ICONS.forEach((id, i) => {
      const it = items.current[i];
      if (!it) return;
      const ang = ring.current.a + (i / n) * Math.PI * 2 + Math.PI / 2 - 0.75;
      const isActive = i === active;
      it.position.set(Math.cos(ang) * R, -Math.sin(ang) * R * 0.32 - 0.1 + Math.sin(t + i) * 0.08, Math.sin(ang) * R * 0.7);
      const s = isActive ? 1.0 : 0.5;
      easing.damp3(it.scale, [s, s, s], 0.3, dt);
      const b = ICON_BASE_ROT[id];
      it.rotation.set(b[0] + Math.sin(t * 0.7 + i) * 0.15, b[1] + t * (isActive ? 0.6 : 0.25), b[2]);
      easing.damp(mats.accent[i], 'emissiveIntensity', isActive ? 2.4 : 0.4, 0.25, dt);
    });
  });

  return (
    <group ref={group}>
      {ICONS.map((id, i) => (
        <group key={id} ref={(m) => (items.current[i] = m)}>
          <mesh geometry={nodes[`icon_${id}_main`].geometry} material={mats.main} position={nodes[`icon_${id}_main`].position} rotation={nodes[`icon_${id}_main`].rotation} />
          <mesh geometry={nodes[`icon_${id}_accent`].geometry} material={mats.accent[i]} position={nodes[`icon_${id}_accent`].position} rotation={nodes[`icon_${id}_accent`].rotation} />
        </group>
      ))}
    </group>
  );
}

// --------------------------------------------------------------------------- polvo de fondo

function Dust({ count = 600 }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const r = rand(7);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (r() - 0.5) * 30;
      pos[i * 3 + 1] = (r() - 0.5) * 20;
      pos[i * 3 + 2] = -14 + r() * 14;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, [count]);
  useFrame((state) => {
    if (!ref.current) return;
    const y = (window.scrollY * 0.004) % 20;
    ref.current.position.y = y > 10 ? y - 20 : y;
    ref.current.rotation.y = state.clock.elapsedTime * 0.01 + store.pointer.x * 0.03;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color={BRAND.indigoLight} size={0.035} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

// --------------------------------------------------------------------------- utilidades del lienzo

function Pauser() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => subscribe((type) => type === 'paused' && setFrameloop(store.paused ? 'never' : 'always')), [setFrameloop]);
  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-5, 6, 8]} intensity={1.6} color="#fff4e6" />
      <directionalLight position={[6, -2, 3]} intensity={1.2} color={BRAND.indigoLight} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[-4, 5, 6]} scale={[8, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.2} color={BRAND.indigoLight} position={[6, 0, 4]} scale={[3, 8, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, -5, 5]} scale={4} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.6} color="#2a3a66" position={[0, 0, -8]} scale={[20, 20, 1]} />
      </Environment>
    </>
  );
}

// Si un modelo falla al cargar, se omite sin romper el resto de la escena.
class Safe extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e) {
    console.warn('[3D] modelo omitido:', e?.message);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Experience() {
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches);
  const [dpr, setDpr] = useState(mobile ? 1.5 : 1.75);
  const [fx, setFx] = useState(!mobile);

  return (
    <Canvas
      className="world-canvas"
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 12], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={undefined}
      style={{ pointerEvents: 'none' }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setFx(false);
        }}
      />
      <Pauser />
      <Lights />
      <Safe>
        <Suspense fallback={null}>
          <Logo />
        </Suspense>
      </Safe>
      <Safe>
        <Suspense fallback={null}>
          <Chaos density={mobile ? 0.55 : 1} />
        </Suspense>
      </Safe>
      <Safe>
        <Suspense fallback={null}>
          <ServiceIcons />
        </Suspense>
      </Safe>
      {DIORAMAS.map((d) => (
        <Safe key={d.id}>
          <Suspense fallback={null}>
            <Diorama {...d} />
          </Suspense>
        </Safe>
      ))}
      <Dust count={mobile ? 250 : 600} />
      {fx && (
        <EffectComposer multisampling={4} disableNormalPass>
          <Bloom mipmapBlur luminanceThreshold={0.92} luminanceSmoothing={0.1} intensity={0.85} radius={0.75} />
          <Vignette offset={0.25} darkness={0.55} />
        </EffectComposer>
      )}
    </Canvas>
  );
}

useGLTF.preload('/3d/logo.glb');
useGLTF.preload('/3d/props.glb');
