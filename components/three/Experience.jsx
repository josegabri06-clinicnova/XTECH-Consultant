'use client';

// Escena 3D de toda la home: un único lienzo fijo detrás del contenido.
// Los modelos salen de Blender (carpeta /blender → public/3d). Cada objeto se coloca sobre
// un "ancla" del HTML (un div vacío en cada sección), así el diseño responsive lo decide el CSS
// y la escena solo sigue a esos huecos mientras haces scroll.

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, PerformanceMonitor, RoundedBox, useGLTF, useTexture } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { easing } from 'maath';
import { store, subscribe, emit } from '../../lib/scene-store';
import { hotspots } from '../../lib/project-scenes';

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

// Tamaño del logo con su anillo de iconos en Servicios: que el anillo nunca salga de la pantalla.
const RING_R = 2.6;
function servicesFit(rect, viewport) {
  const base = Math.min(rect.w / 4.6, rect.h / 3.9);
  const room = Math.min(rect.x + viewport.width / 2, viewport.width / 2 - rect.x) - 0.25;
  return Math.max(0.05, Math.min(base, room / (RING_R + 0.75)));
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
    const fit = (name === 'services' ? servicesFit(rect, viewport) : Math.min(rect.w / 4.6, rect.h / 3.9)) * rect.scale;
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

    firstFrame.current = false;
    if (!store.ready && ++frames.current > 3) {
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
  const spin = useRef({ v: 0 });
  const hv = useMemo(() => new THREE.Vector3(), []);
  const follow = useAnchorFollower(project ? ['story', 'projects', `projects:${project}`] : ['story']);
  const material = useMemo(() => {
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  }, [tex]);
  const geometry = nodes['diorama_' + id].geometry;
  useWarmup(group, [tex]);

  useFrame((state, dt) => {
    const { viewport, clock } = state;
    const { name: anchorName, rect, near } = follow(viewport, (n) => (n === 'story' ? story !== null : project !== null));
    const name = anchorName.startsWith('projects') ? 'projects' : anchorName;
    const g = group.current;
    if (!rect) return;
    const wanted =
      near && ((name === 'story' && store.chapter === story) || (name === 'projects' && store.activeProject === project));
    easing.damp(appear.current, 'v', wanted ? 1 : 0, wanted ? 0.45 : 0.25, dt);
    const a = appear.current.v;
    g.visible = a > 0.01;
    if (!g.visible) {
      g.position.set(rect.x, rect.y, 0);
      store.hotspotEls?.[project]?.forEach((el) => el?.classList.remove('is-visible'));
      return;
    }
    if (name === 'projects' && wanted) store.dioramaYaw = inner.current.rotation.y;
    // La maqueta (base de 4.4 con edificios) ocupa unas 6.4 × 5.4 unidades en esta vista.
    const fit = (name === 'projects' ? Math.min(rect.w / 7.4, rect.h / 6.6) : Math.min(rect.w / 7.0, rect.h / 5.8)) * rect.scale;
    followTo(g, rect.x, rect.y, 0, dt, 0.2, viewport);
    g.scale.setScalar(fit * (0.6 + 0.4 * a));
    const t = clock.elapsedTime;
    const inProjects = name === 'projects';
    if (inProjects) {
      // giro: lento y continuo + lo que arrastre el usuario (amortiguado)
      easing.damp(spin.current, 'v', store.projectSpin || 0, 0.25, dt);
    }
    const turn =
      name === 'story'
        ? (store.story * 3 - store.chapter - 0.5) * 0.5
        : store.reduced
        ? spin.current.v
        : Math.sin(t * 0.18) * 0.3 + spin.current.v;
    inner.current.rotation.set(
      0.42 - store.pointer.y * 0.06,
      -Math.PI / 4 + turn + store.pointer.x * (inProjects ? 0.08 : 0.2) + (1 - a) * 2.2,
      0
    );
    inner.current.position.y = -0.9 - (1 - a) * 2.2;
    material.opacity = a;
    material.transparent = a < 0.999;

    // Puntos interactivos: de coordenadas de la maqueta a píxeles de la sala de proyectos.
    if (inProjects && project && store.hotspotLayer) {
      const els = store.hotspotEls?.[project];
      const spots = hotspots[project];
      if (els && spots) {
        const lr = store.hotspotLayerRect || store.hotspotLayer.getBoundingClientRect();
        const W = window.innerWidth;
        const H = window.innerHeight;
        g.updateMatrixWorld();
        spots.forEach((sp, i) => {
          const el = els[i];
          if (!el || !el.isConnected) return;
          hv.set(sp.p[0], sp.p[2], -sp.p[1]);
          inner.current.localToWorld(hv);
          hv.project(state.camera);
          const x = (hv.x * 0.5 + 0.5) * W - lr.left;
          const y = (-hv.y * 0.5 + 0.5) * H - lr.top;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
          const vis = a > 0.85 && wanted;
          el.classList.toggle('is-visible', vis);
          el.classList.toggle('is-flip', x > lr.width * 0.6);
        });
      }
    }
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
    const fit = servicesFit(rect, viewport);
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
    const R = RING_R;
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


// --------------------------------------------------------------------------- sala de proyectos: plataforma y actividad

const CHANNELS = ['#2C5BD9', '#F5C518', '#FF5A5F', '#1FA0A0', BRAND.indigo]; // Booking, Expedia, Airbnb, Vrbo, directa

function bezier(out, a, c, b, u) {
  const k = 1 - u;
  out.set(
    k * k * a[0] + 2 * k * u * c[0] + u * u * b[0],
    k * k * a[1] + 2 * k * u * c[1] + u * u * b[1],
    k * k * a[2] + 2 * k * u * c[2] + u * u * b[2]
  );
  return out;
}

function ProjectFX() {
  const props = useGLTF('/3d/props.glb').nodes;
  const icons = useGLTF('/3d/icons.glb').nodes;
  const follow = useAnchorFollower(['projects', 'projects:stayra', 'projects:clinicnova', 'projects:4stancias']);
  const outer = useRef();
  const tilt = useRef();
  const yawG = useRef();
  const table = useRef();
  const pulses = useRef([]);
  const chips = useRef([]);
  const bubbles = useRef([]);
  const pins = useRef([]);
  const letters = useRef([]);
  const mix = useRef({ stayra: 0, clinicnova: 0, '4stancias': 0 });
  const v = useMemo(() => new THREE.Vector3(), []);
  useWarmup(outer);

  const m = useMemo(
    () => ({
      disc: new THREE.MeshStandardMaterial({ color: '#121a2c', roughness: 0.35, metalness: 0.7 }),
      ring: new THREE.MeshBasicMaterial({ color: new THREE.Color(BRAND.indigoLight).multiplyScalar(2.2), toneMapped: false }),
      tick: new THREE.MeshBasicMaterial({ color: new THREE.Color(BRAND.indigoLight).multiplyScalar(1.4), toneMapped: false }),
      pulse: [0, 1].map(
        () => new THREE.MeshBasicMaterial({ color: new THREE.Color(BRAND.indigoLight).multiplyScalar(2), transparent: true, opacity: 0, toneMapped: false, depthWrite: false })
      ),
      chips: CHANNELS.map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.35 })),
      white: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4 }),
      green: new THREE.MeshStandardMaterial({ color: '#25D366', emissive: '#25D366', emissiveIntensity: 0.4, roughness: 0.4 }),
      bubbleW: new THREE.MeshStandardMaterial({ color: '#F2F2EC', roughness: 0.4 }),
      pin: new THREE.MeshPhysicalMaterial({ color: BRAND.ceramic, roughness: 0.3, clearcoat: 1 }),
      pinAcc: new THREE.MeshStandardMaterial({ color: BRAND.indigo, emissive: BRAND.indigo, emissiveIntensity: 1.6 }),
      envelope: new THREE.MeshStandardMaterial({ color: '#F2EAD3', roughness: 0.6 }),
    }),
    []
  );

  const ticks = useMemo(() => Array.from({ length: 60 }, (_, i) => (i / 60) * Math.PI * 2), []);

  useFrame((state, dt) => {
    const { viewport, clock } = state;
    const t = clock.elapsedTime;
    const { rect, near } = follow(viewport, (n) => n === 'projects' || n === `projects:${store.activeProject}`);
    const o = outer.current;
    if (!rect) return;
    o.visible = near;
    if (!near) return;
    const fit = Math.min(rect.w / 7.4, rect.h / 6.6) * rect.scale;
    followTo(o, rect.x, rect.y, 0, dt, 0.2, viewport);
    o.scale.setScalar(fit);
    tilt.current.rotation.x = 0.42 - store.pointer.y * 0.06;
    yawG.current.rotation.y = store.dioramaYaw ?? -Math.PI / 4;
    table.current.rotation.y = t * 0.15;

    // pulso al cambiar de proyecto y uno suave cada pocos segundos
    const since = (performance.now() - (store.projectChangedAt || -1e9)) / 1000;
    pulses.current.forEach((r, i) => {
      if (!r) return;
      const ph = since < 1.6 ? clamp01((since - i * 0.18) / 1.2) : ((t * 0.33 + i * 0.5) % 1);
      const strong = since < 1.6 ? 1 : 0.35;
      r.scale.setScalar(1 + ph * 0.9);
      m.pulse[i].opacity = (1 - ph) * strong;
    });

    for (const id of Object.keys(mix.current)) {
      const target = store.activeProject === id ? 1 : 0;
      mix.current[id] += (target - mix.current[id]) * (1 - Math.exp(-dt * 5));
    }
    const yaw = yawG.current.rotation.y;

    // Stayra: reservas de cada canal que vuelan hasta el hotel
    const ms = mix.current.stayra;
    chips.current.forEach((c, i) => {
      if (!c) return;
      c.visible = ms > 0.02;
      if (!c.visible) return;
      const u = (t / 3.2 + i / CHANNELS.length) % 1;
      const ang = (i / CHANNELS.length) * Math.PI * 2 + 0.6;
      const a = [Math.cos(ang) * 4.4, 2.4 + Math.sin(i * 2.1) * 0.4, Math.sin(ang) * 4.4];
      const b = [0, 1.5, 0.2];
      const ctl = [a[0] * 0.55, 3.6, a[2] * 0.55];
      bezier(v, a, ctl, b, u);
      c.position.copy(v);
      const sc = Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.18) * ms;
      c.scale.setScalar(Math.max(sc, 0.0001) * 0.8);
      c.rotation.set(-0.42 + Math.sin(t * 0.9 + i) * 0.15, Math.sin(t + i) * 0.35, Math.sin(t * 1.3 + i) * 0.12);
    });

    // ClinicNova: mensajes de WhatsApp que salen de la clínica
    const mc = mix.current.clinicnova;
    bubbles.current.forEach((b, i) => {
      if (!b) return;
      b.visible = mc > 0.02;
      if (!b.visible) return;
      const u = (t / 3.6 + i / 6) % 1;
      const side = i % 2 ? 1 : -1;
      b.position.set(-0.6 + side * (0.35 + u * 0.9), 2.3 + u * 1.5, -0.38 + Math.sin(i * 1.7) * 0.4);
      const pop = u < 0.12 ? 1.25 * Math.sin((u / 0.12) * Math.PI * 0.5 + 0.0) : 1;
      const sc = Math.min(pop, (1 - u) / 0.2, 1.15) * mc;
      b.scale.setScalar(Math.max(sc, 0.0001) * 0.75);
      // de cara a la cámara: deshacer el giro de la maqueta y la inclinación de la plataforma
      b.rotation.set(Math.PI / 2 - 0.42, -yaw, side * 0.1, 'YXZ');
    });

    // 4 Stancias: chinchetas sobre las viviendas y consultas que llegan
    const ma = mix.current['4stancias'];
    pins.current.forEach((pn, i) => {
      if (!pn) return;
      pn.visible = ma > 0.02;
      if (!pn.visible) return;
      const drop = clamp01(ma * 1.4 - i * 0.15);
      pn.position.y = PIN_POS[i][1] + 0.25 + Math.sin(t * 2 + i) * 0.08 + (1 - drop) * 2.5;
      pn.rotation.y = t * 1.2 + i;
      pn.scale.setScalar(0.32 * drop + 0.0001);
    });
    letters.current.forEach((l, i) => {
      if (!l) return;
      l.visible = ma > 0.02;
      if (!l.visible) return;
      const u = (t / 3 + i / 3) % 1;
      const ang = -2.2 + i * 0.9;
      bezier(v, [Math.cos(ang) * 4.4, 2.6, Math.sin(ang) * 4.4], [Math.cos(ang) * 2.6, 3.6, Math.sin(ang) * 2.6], [1.45, 0.6, -0.5], u);
      l.position.copy(v);
      const sc = Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.15) * ma;
      l.scale.setScalar(Math.max(sc, 0.0001) * 0.75);
      l.rotation.set(-0.5, -ang, 0.2);
    });
  });

  return (
    <group ref={outer} visible={false}>
      <group ref={tilt} position={[0, -0.9, 0]}>
        {/* plataforma giratoria */}
        <mesh position={[0, -0.62, 0]} material={m.disc}>
          <cylinderGeometry args={[3.35, 3.5, 0.14, 96]} />
        </mesh>
        <group ref={table} position={[0, -0.54, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={m.ring}>
            <torusGeometry args={[3.42, 0.02, 8, 180]} />
          </mesh>
          {ticks.map((a, i) => (
            <mesh key={i} position={[Math.cos(a) * 3.2, 0, Math.sin(a) * 3.2]} rotation={[0, -a, 0]} material={m.tick}>
              <boxGeometry args={[i % 5 ? 0.12 : 0.28, 0.01, 0.025]} />
            </mesh>
          ))}
        </group>
        {[0, 1].map((i) => (
          <mesh key={i} ref={(r) => (pulses.current[i] = r)} position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.pulse[i]}>
            <torusGeometry args={[3.45, 0.015, 6, 160]} />
          </mesh>
        ))}

        {/* Stayra: reservas entrando desde los canales */}
        {CHANNELS.map((c, i) => (
          <group key={c} ref={(r) => (chips.current[i] = r)} visible={false}>
            <RoundedBox args={[0.62, 0.38, 0.07]} radius={0.05} smoothness={3} material={m.chips[i]} />
            <mesh position={[-0.06, 0.05, 0.04]} material={m.white}>
              <boxGeometry args={[0.34, 0.05, 0.01]} />
            </mesh>
            <mesh position={[-0.12, -0.06, 0.04]} material={m.white}>
              <boxGeometry args={[0.22, 0.04, 0.01]} />
            </mesh>
          </group>
        ))}

        <group ref={yawG}>
          {/* ClinicNova: mensajes */}
          {Array.from({ length: 6 }, (_, i) => (
            <mesh
              key={i}
              ref={(r) => (bubbles.current[i] = r)}
              geometry={props.prop_bubble.geometry}
              material={i % 2 ? m.bubbleW : m.green}
              visible={false}
            />
          ))}
          {/* 4 Stancias: chinchetas sobre las viviendas */}
          {PIN_POS.map((pp, i) => (
            <group key={i} ref={(r) => (pins.current[i] = r)} position={pp} visible={false}>
              <mesh geometry={icons.icon_route_main.geometry} material={m.pin} position={icons.icon_route_main.position} />
              <mesh geometry={icons.icon_route_accent.geometry} material={m.pinAcc} position={icons.icon_route_accent.position} />
            </group>
          ))}
        </group>

        {/* 4 Stancias: consultas que llegan */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(r) => (letters.current[i] = r)} geometry={props.prop_envelope.geometry} material={m.envelope} visible={false} />
        ))}
      </group>
    </group>
  );
}

// Encima de la azotea y de los balcones (coordenadas three.js de la maqueta de apartamentos)
const PIN_POS = [
  [-1.1, 3.1, -1.0],
  [0.35, 3.1, -1.0],
  [1.45, 2.4, -1.1],
];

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
      const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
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

export default function Experience() {
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches);
  const [dpr, setDpr] = useState(mobile ? 1.25 : 1.5);
  const [fx, setFx] = useState(!mobile);
  // 0..6: iconos, maquetas (hotel, clínica, restaurante, apartamentos) y la sala de proyectos
  const loaded = useStagedLoad(6);

  return (
    <Canvas
      className="world-canvas"
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 12], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: !fx, alpha: true, powerPreference: 'high-performance', stencil: false }}
      style={{ pointerEvents: 'none' }}
    >
      <PerformanceMonitor
        ms={250}
        iterations={6}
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
      {loaded >= 1 && (
        <Safe>
          <Suspense fallback={null}>
            <ServiceIcons />
          </Suspense>
        </Safe>
      )}
      {DIORAMAS.map(
        (d, i) =>
          loaded >= 2 + i && (
            <Safe key={d.id}>
              <Suspense fallback={null}>
                <Diorama {...d} />
              </Suspense>
            </Safe>
          )
      )}
      {loaded >= 6 && (
        <Safe>
          <Suspense fallback={null}>
            <ProjectFX />
          </Suspense>
        </Safe>
      )}
      <Dust count={mobile ? 200 : 450} />
      {fx && (
        <EffectComposer multisampling={0} disableNormalPass>
          <Bloom mipmapBlur levels={6} luminanceThreshold={0.92} luminanceSmoothing={0.1} intensity={0.85} radius={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}

useGLTF.preload('/3d/logo.glb');
useGLTF.preload('/3d/props.glb');
