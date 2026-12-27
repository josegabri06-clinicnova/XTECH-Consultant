'use client';

// Escena 3D de toda la home: un único lienzo fijo detrás del contenido.
// Los modelos salen de Blender (carpeta /blender → public/3d). Cada objeto se coloca sobre
// un "ancla" del HTML (un div vacío en cada sección), así el diseño responsive lo decide el CSS
// y la escena solo sigue a esos huecos mientras haces scroll.

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF, useTexture } from '@react-three/drei';
import { easing } from 'maath';
import { store, subscribe, emit } from '../../lib/scene-store';
import { createStage, BUSINESSES } from '../../lib/stage3d';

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
  // posiciones medidas por el director de scroll en este mismo fotograma
  const r = store.rects?.[name] || el.getBoundingClientRect();
  if (!r.width || !r.height) return null; // hueco oculto (p. ej. el de móvil en escritorio)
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

// Antes de que un objeto aparezca: decodifica sus imágenes, las sube a la GPU y compila
// sus shaders en segundo plano. Así no hay tirones la primera vez que entra en pantalla.
function useWarmup(ref, textures = []) {
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    let cancelled = false;
    const decodes = textures.map((t) => (t?.image?.decode ? t.image.decode().catch(() => {}) : null));
    Promise.all(decodes).then(() => {
      if (cancelled || !ref.current) return;
      textures.forEach((t) => t && gl.initTexture(t));
      const done = gl.compileAsync ? gl.compileAsync(ref.current, camera, scene) : gl.compile(ref.current, camera, scene);
      Promise.resolve(done).catch(() => {});
    });
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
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
  const follow = useAnchorFollower(['hero', 'contact']);
  const firstFrame = useRef(true);
  const frames = useRef(0);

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

  // resplandor detrás del logo: una textura en vez de un efecto de pantalla completa (mucho más barato)
  const halo = useRef();
  const haloMat = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(110,108,255,1)');
    gr.addColorStop(0.5, 'rgba(90,88,240,0.35)');
    gr.addColorStop(1, 'rgba(75,74,228,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 256, 256);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  }, []);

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
    easing.damp(materials.accent, 'emissiveIntensity', Math.min(glow, 2.2), 0.15, dt);
    easing.damp(haloMat, 'opacity', Math.min(0.8, glow * 0.22) * assembled, 0.2, dt);
    halo.current.lookAt(state.camera.position);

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

    firstFrame.current = false;
    if (!store.ready && ++frames.current > 3) {
      store.ready = true;
      emit('ready');
    }
  });

  return (
    <group ref={group}>
      <mesh ref={halo} position={[0.2, 0, -1.6]} material={haloMat}>
        <planeGeometry args={[11, 11]} />
      </mesh>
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
      return { ...tp, items, c: new THREE.Color(tp.color) };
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
        cA.copy(tp.c).lerp(it.highlight ? indigo : slate, smooth(0.3, 1, o));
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

// --------------------------------------------------------------------------- iconos de servicios

const ICONS = ['soft', 'auto', 'crm', 'data', 'route']; // mismo orden que lib/content.js → services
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
  useWarmup(group);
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
    const fit = Math.min(rect.w / 5.6, rect.h / 6.4);
    followTo(g, rect.x, rect.y, 0, dt, 0.25, viewport);
    g.scale.setScalar(fit);
    const t = clock.elapsedTime;
    const n = ICONS.length;
    const active = Math.max(0, store.activeService);
    // El corro gira para traer delante, en grande, el servicio que se está leyendo.
    const cur = ring.current.a;
    const target = -(active / n) * Math.PI * 2;
    const diff = Math.atan2(Math.sin(target - cur), Math.cos(target - cur));
    easing.damp(ring.current, 'a', cur + diff, 0.35, dt);
    ICONS.forEach((id, i) => {
      const it = items.current[i];
      if (!it) return;
      const ang = ring.current.a + (i / n) * Math.PI * 2;
      const front = (Math.cos(ang) + 1) / 2; // 1 = delante, 0 = al fondo
      const big = Math.pow(front, 3);
      it.position.set(Math.sin(ang) * 2.0, 1.9 - 2.4 * big + Math.sin(t * 1.1 + i) * 0.08, -3 + front * 3.6);
      it.scale.setScalar(0.5 + 1.75 * big);
      const b = ICON_BASE_ROT[id];
      it.rotation.set(b[0] + Math.sin(t * 0.7 + i) * 0.12 - store.pointer.y * 0.15, b[1] + Math.sin(t * 0.6 + i) * 0.5 + store.pointer.x * 0.3 + Math.sin(ang) * 1.2, b[2]);
      mats.accent[i].emissiveIntensity = 0.35 + big * 0.55;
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


// --------------------------------------------------------------------------- negocios (lib/stage3d.js)

function Businesses() {
  const props = useGLTF('/3d/props.glb').nodes;
  const icons = useGLTF('/3d/icons.glb').nodes;
  const models = useGLTF(BUSINESSES.map((b) => `/3d/${b.id}.glb`));
  const maps = useTexture(BUSINESSES.map((b) => `/3d/${b.id}.jpg`));
  const screens = useTexture(BUSINESSES.map((b) => `/3d/pantallas/${b.id}.webp`));
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);
  const scene = useThree((s) => s.scene);

  const stage = useMemo(() => {
    screens.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
    const dioramas = BUSINESSES.map((b, i) => ({ geometry: models[i].nodes['diorama_' + b.id].geometry, texture: maps[i] }));
    return createStage({ dioramas, screens, props, icons });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Antes de que haga falta: subir las imágenes a la tarjeta gráfica de una en una y compilar.
  useEffect(() => {
    let dead = false;
    const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 60));
    const queue = [maps[0], screens[0], maps[1], screens[1], maps[2], screens[2], maps[3], screens[3]];
    const next = () => {
      if (dead) return;
      const t = queue.shift();
      if (t) {
        const up = () => {
          if (dead) return;
          gl.initTexture(t);
          idle(next);
        };
        (t.image?.decode ? t.image.decode() : Promise.resolve()).then(up, up);
      } else gl.compileAsync?.(stage.root, camera, scene).catch(() => {});
    };
    idle(next);
    return () => {
      dead = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const p = useRef({ x: 0, y: 0 });
  // Si llega tarde (conexión lenta) y ya se está viendo un negocio, entra desde abajo.
  const late = useRef(store.biz > -0.9 ? 1 : 0);
  useFrame((state, dt) => {
    if (late.current > 0) {
      late.current = Math.max(0, late.current - Math.min(dt, 0.1) / 0.9);
      stage.root.position.y = -state.viewport.height * 1.2 * late.current ** 3;
    }
    easing.damp(p.current, 'x', store.pointer.x, 0.35, dt);
    easing.damp(p.current, 'y', store.pointer.y, 0.35, dt);
    stage.update(state.clock.elapsedTime, {
      pos: store.biz,
      view: { w: state.viewport.width, h: state.viewport.height },
      pointer: p.current,
      still: store.reduced,
    });
  });

  return <primitive object={stage.root} />;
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
    ref.current.visible = store.biz < -0.6 || store.biz > 3.6; // solo sobre fondo oscuro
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

// Lo que no se ve al principio se carga después, de uno en uno, cuando la portada ya va fluida.
function useStagedLoad(total, first = 1500, gap = 900) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let timer;
    let count = 0;
    const next = () => {
      count += 1;
      setN(count);
      if (count < total) timer = setTimeout(next, gap);
    };
    const start = () => {
      const idle = window.requestIdleCallback ? (fn) => requestIdleCallback(fn, { timeout: 300 }) : (fn) => setTimeout(fn, 1);
      timer = setTimeout(() => idle(next), first);
    };
    if (store.ready) start();
    const unsub = subscribe((t) => t === 'ready' && start());
    return () => {
      clearTimeout(timer);
      unsub();
    };
  }, [total, first, gap]);
  return n;
}

// Vigila los fotogramas por segundo. Si el equipo va justo baja la resolución; si ni así llega
// y la persona sigue en la portada, avisa para cambiar a la versión en vídeo.
const LEVELS = [1.5, 1.15, 0.85];
function Guard({ level, setLevel }) {
  const w = useRef({ t: 0, n: 0, skip: 1.2 });
  useFrame((_, dt) => {
    const a = w.current;
    if (document.hidden || dt > 0.6 || window.__force3d) return;
    if (a.skip > 0) {
      a.skip -= dt;
      return;
    }
    a.t += dt;
    a.n += 1;
    if (a.t < 1.4) return;
    const fps = a.n / a.t;
    a.t = 0;
    a.n = 0;
    if (fps < 44 && level < LEVELS.length - 1) {
      setLevel(level + 1);
      a.skip = 0.5;
    } else if (fps < 24 && level === LEVELS.length - 1 && store.biz <= -0.99) emit('slow');
  });
  return null;
}

export default function Experience() {
  const [level, setLevel] = useState(0);
  // Lo que no se ve al principio espera a que la portada vaya fluida: primero los negocios.
  const loaded = useStagedLoad(2, 150, 1200);

  return (
    <Canvas
      className="world-canvas"
      dpr={[Math.min(1, LEVELS[level]), LEVELS[level]]}
      camera={{ position: [0, 0, 12], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
      style={{ pointerEvents: 'none' }}
    >
      <Guard level={level} setLevel={setLevel} />
      <Pauser />
      <Lights />
      <Safe>
        <Suspense fallback={null}>
          <Logo />
        </Suspense>
      </Safe>
      <Safe>
        <Suspense fallback={null}>
          <Chaos />
        </Suspense>
      </Safe>
      {loaded >= 1 && (
        <Safe>
          <Suspense fallback={null}>
            <Businesses />
          </Suspense>
        </Safe>
      )}
      {loaded >= 2 && (
        <Safe>
          <Suspense fallback={null}>
            <ServiceIcons />
          </Suspense>
        </Safe>
      )}
      <Dust count={350} />
    </Canvas>
  );
}

useGLTF.preload('/3d/logo.glb');
useGLTF.preload('/3d/props.glb');
