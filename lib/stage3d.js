// Escena de los negocios: la maqueta de cada uno (hecha en Blender, con la luz ya horneada) y
// un móvil 3D que enseña el programa de verdad. Es three.js puro porque se usa en dos sitios:
//  - en ordenador, en vivo, dentro de components/three/Experience.jsx
//  - para grabar los vídeos del móvil (scripts/video), que son esta misma escena fotograma a fotograma.
// Todo el movimiento depende solo del tiempo `t` y se repite cada LOOP segundos.
import * as THREE from 'three';

export const LOOP = 6;

// Alturas en píxeles del atlas de cada pantalla: contenido que se desliza, cabecera y barra inferior fijas.
export const BUSINESSES = [
  { id: 'hotel', screen: { content: 2243, header: 0, nav: 120 }, lift: 0, chips: ['#2C5BD9', '#F5C518', '#FF5A5F', '#1FA0A0', '#4B4AE4'] },
  { id: 'apartamentos', screen: { content: 2363, header: 90, nav: 0 }, lift: -0.1 },
  { id: 'clinica', screen: { content: 2650, header: 103, nav: 107 }, lift: 0.25 },
  { id: 'restaurante', screen: { content: 2191, header: 103, nav: 103 }, lift: 0.35 },
];

const W = 640; // ancho de las pantallas
const PH = 5.2; // alto del móvil
const PW = PH * 0.4865;
const BEZEL = 0.085;
const SW = PW - BEZEL * 2;
const SH = PH - BEZEL * 2;
const VIS = W * (SH / SW); // píxeles que caben en la pantalla

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const TAU = Math.PI * 2;

function roundedShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

function glow(size, stops) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Pantalla: un solo plano de esquinas redondeadas cuyo shader compone cabecera fija, contenido
// que se desliza, barra inferior y la "isla" de la cámara.
function screenMaterial(tex, s) {
  const total = s.content + s.header + s.nav;
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: tex },
      scroll: { value: 0 },
      flash: { value: 0 },
      vis: { value: VIS },
      dims: { value: new THREE.Vector4(s.content, s.header, s.nav, total) },
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      uniform sampler2D map; uniform float scroll, vis, flash; uniform vec4 dims; varying vec2 vUv;
      void main(){
        float y = (1.0 - vUv.y) * vis;            // px desde arriba
        float top = 46.0;                         // hueco de la barra de estado
        float py;
        if (y < top) py = dims.y > 0.0 ? dims.x + 3.0 : 3.0;
        else if (y < top + dims.y) py = dims.x + (y - top);
        else if (y > vis - dims.z) py = dims.x + dims.y + (y - (vis - dims.z));
        else py = clamp(y - top - dims.y + scroll, 1.0, dims.x - 1.0);
        vec2 uv = vec2(y < top ? 0.5 : vUv.x, 1.0 - py / dims.w);
        vec4 c = textureGrad(map, uv, dFdx(vUv) * vec2(1.0, vis / dims.w), dFdy(vUv) * vec2(1.0, vis / dims.w));
        vec2 q = vec2((vUv.x - 0.5) * 640.0, y - 27.0);
        float d = length(max(abs(q) - vec2(62.0, 0.0), 0.0)) - 15.0;
        float sheen = smoothstep(0.0, 0.5, vUv.x * 0.7 + vUv.y - 1.05) * 0.06;
        c.rgb += sheen + flash;
        c.rgb = mix(vec3(0.004), c.rgb, smoothstep(-0.8, 0.8, d));
        gl_FragColor = vec4(c.rgb, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

// Trasera del móvil: el índigo de la marca, las cámaras y el símbolo de XTech.
function backTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1052;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 512, 1052);
  gr.addColorStop(0, '#6f6eff');
  gr.addColorStop(0.55, '#4b4ae4');
  gr.addColorStop(1, '#2d2ca6');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 1052);
  g.fillStyle = 'rgba(18,20,70,0.55)';
  g.beginPath();
  g.roundRect(36, 36, 210, 210, 56);
  g.fill();
  [[96, 96], [96, 186], [186, 141]].forEach(([x, y]) => {
    g.fillStyle = '#0a0f1c';
    g.beginPath();
    g.arc(x, y, 38, 0, 7);
    g.fill();
    g.fillStyle = '#39408a';
    g.beginPath();
    g.arc(x - 8, y - 8, 12, 0, 7);
    g.fill();
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const img = new Image();
  img.onload = () => {
    g.drawImage(img, 146, 440, 220, 186);
    t.needsUpdate = true;
  };
  img.src = '/brand/xtech-symbol-ondark.svg';
  return t;
}

function buildPhone(textures) {
  const g = new THREE.Group();
  const shape = roundedShape(PW - 0.05, PH - 0.05, 0.36);
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 4, curveSegments: 20 }),
    new THREE.MeshPhysicalMaterial({ color: '#0d1220', roughness: 0.28, metalness: 0.75, clearcoat: 1, clearcoatRoughness: 0.15 })
  );
  body.position.z = -0.19;
  g.add(body);
  const face = new THREE.ShapeGeometry(roundedShape(SW, SH, 0.3), 20);
  const p = face.attributes.position;
  const uv = face.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / SW + 0.5, p.getY(i) / SH + 0.5);
  const mats = BUSINESSES.map((b, i) => screenMaterial(textures[i], b.screen));
  const screen = new THREE.Mesh(face, mats[0]);
  screen.position.z = 0.012;
  g.add(screen);
  // trasera: se ve durante la vuelta que da entre negocio y negocio
  const back = new THREE.Mesh(face, new THREE.MeshBasicMaterial({ map: backTexture(), toneMapped: false }));
  back.rotation.y = Math.PI;
  back.position.z = -0.23;
  back.scale.set(PW / SW - 0.02, PH / SH - 0.01, 1);
  g.add(back);
  // botón lateral
  const btn = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.5, 0.07), body.material);
  btn.position.set(PW / 2 + 0.018, 0.75, -0.1);
  g.add(btn);
  return { group: g, screen, mats };
}

function buildChip(color) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedShape(0.86, 0.52, 0.12), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 10 }),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.25, roughness: 0.4 })
  );
  g.add(box);
  const white = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  [[-0.08, 0.09, 0.5, 0.075], [-0.17, -0.08, 0.32, 0.06]].forEach(([x, y, w, h]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), white);
    m.position.set(x, y, 0.075);
    g.add(m);
  });
  return g;
}

// assets: { dioramas: [Mesh geometry + textura], screens: [texturas], props, icons (nodos glTF) }
export function createStage({ dioramas, screens, props, icons }) {
  const root = new THREE.Group();
  const phone = buildPhone(screens);
  const shadowTex = glow(256, [[0, 'rgba(10,14,34,0.62)'], [0.45, 'rgba(10,14,34,0.32)'], [1, 'rgba(10,14,34,0)']]);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false });
  const phoneShadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMat);
  root.add(phoneShadow, phone.group);

  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, ...o });
  const items = dioramas.map(({ geometry, texture }, i) => {
    const b = BUSINESSES[i];
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const holder = new THREE.Group();
    const tilt = new THREE.Group();
    const spin = new THREE.Group();
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
    spin.add(mesh);
    tilt.add(spin);
    holder.add(tilt);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 3.4), shadowMat.clone());
    shadow.position.set(0, -2.15, -1.5);
    holder.add(shadow);
    root.add(holder);

    // lo que viaja del negocio al móvil
    const flyers = [];
    const add = (o, base = 1) => {
      root.add(o);
      flyers.push({ o, base });
    };
    if (b.id === 'hotel') b.chips.forEach((c) => add(buildChip(c), 0.72));
    if (b.id === 'clinica')
      ['#25D366', '#FFFFFF', '#25D366', '#25D366', '#FFFFFF'].forEach((c) => add(new THREE.Mesh(props.prop_bubble.geometry, std(c, { emissive: c, emissiveIntensity: 0.18 })), 1.05));
    if (b.id === 'restaurante')
      [0, 1, 2, 3, 4].forEach((k) => add(new THREE.Mesh(k % 2 ? props.prop_ticket.geometry : props.prop_paper.geometry, std('#FFFFFF', { emissive: '#ffffff', emissiveIntensity: 0.12 })), 1.0));
    if (b.id === 'apartamentos')
      [0, 1, 2, 3].forEach(() => add(new THREE.Mesh(props.prop_envelope.geometry, std('#FFF6E0', { emissive: '#fff1d0', emissiveIntensity: 0.15 })), 1.0));

    const pins = [];
    if (b.id === 'apartamentos')
      [[-1.1, 3.35, -1.0], [0.35, 3.35, -1.0], [1.45, 2.65, -1.1]].forEach((pp) => {
        const pin = new THREE.Group();
        const a = new THREE.Mesh(icons.icon_route_main.geometry, std('#ffffff', { roughness: 0.25 }));
        a.position.copy(icons.icon_route_main.position);
        const c = new THREE.Mesh(icons.icon_route_accent.geometry, std('#4B4AE4', { emissive: '#4B4AE4', emissiveIntensity: 0.9 }));
        c.position.copy(icons.icon_route_accent.position);
        pin.add(a, c);
        pin.scale.setScalar(0.34);
        spin.add(pin);
        pins.push({ pin, y: pp[1] });
        pin.position.set(...pp);
      });
    return { b, holder, tilt, spin, shadow, flyers, pins };
  });

  const A = new THREE.Vector3();
  const B = new THREE.Vector3();
  const C = new THREE.Vector3();
  const P = new THREE.Vector3();

  // t: segundos. pos: posición continua (0 = hotel, 1 = apartamentos...; −1..0 entra la primera).
  // view: { w, h } del plano z=0. portrait: composición vertical (móvil).
  function update(t, { pos = 0, view, portrait = false, pointer = { x: 0, y: 0 }, still = false, scale = 1 } = {}) {
    const n = items.length;
    const tt = still ? 0 : t;
    const lay = portrait
      ? { ph: 0.5, px: 0.2, py: 0.045, pry: -0.32, ds: 0.0625, dx: -0.06, dy: -0.108, dz: 1.6 }
      : { ph: 0.82, px: 0.285, py: -0.005, pry: -0.4, ds: 0.102, dx: 0.0, dy: -0.185, dz: 1.4 };
    const vh = view.h * scale; // scale < 1 deja aire alrededor (vídeos que luego se recortan)
    const vw = portrait ? Math.min(view.w * scale, vh * 0.62) : Math.min(view.w * scale, vh * 1.9);

    // --- móvil: entra con el primero, da una vuelta entero en cada cambio y se va con el último
    const enter = smooth(-0.95, -0.1, pos);
    const leave = smooth(n - 1 + 0.12, n - 1 + 0.95, pos);
    const k = Math.floor(clamp01((pos + 0.0001) / (n - 1)) * (n - 1) + 0.0001);
    const f = pos < 0 || pos >= n - 1 ? 0 : pos - k;
    const flip = smooth(0.12, 0.88, f);
    const idx = Math.min(n - 1, Math.max(0, flip > 0.5 ? k + 1 : k));
    phone.screen.material = phone.mats[idx];
    const s = (vh * lay.ph) / PH;
    const kick = still ? 0 : Math.pow(Math.max(0, Math.sin((tt / LOOP) * TAU * 5 - 1.1)), 12);
    phone.group.scale.setScalar(s * (1 + kick * 0.012));
    phone.group.position.set(vw * lay.px, vh * lay.py + Math.sin((tt / LOOP) * TAU) * vh * 0.008 - (1 - enter) * vh * 1.15 + leave * vh * 1.2, 0);
    phone.group.rotation.set(
      -0.04 - pointer.y * 0.08,
      lay.pry + Math.sin((tt / LOOP) * TAU + 0.6) * 0.07 + pointer.x * 0.16 + flip * TAU + (1 - enter) * 1.6,
      0.045 + Math.sin(flip * Math.PI) * 0.1
    );
    const sc = BUSINESSES[idx].screen;
    const room = sc.content - (VIS - 46 - sc.header - sc.nav);
    // baja despacio, espera y vuelve
    const c = (tt / LOOP) % 1;
    const sw = smooth(0.14, 0.44, c) - smooth(0.68, 0.96, c);
    phone.mats[idx].uniforms.scroll.value = Math.min(room, 620) * sw;
    phone.mats[idx].uniforms.flash.value = kick * 0.05;
    phoneShadow.position.set(phone.group.position.x + s * 0.1, phone.group.position.y - vh * (lay.ph * 0.5 + 0.03), -1);
    phoneShadow.scale.set(s * 4.6, s * 0.9, 1);
    shadowMat.opacity = enter * (1 - leave) * (1 - Math.sin(flip * Math.PI) * 0.6);

    // --- maquetas
    items.forEach((it, i) => {
      const d = pos - i; // <0 por llegar, >0 yéndose
      const vis = d > -1 && d < 1;
      it.holder.visible = vis;
      const on = vis ? 1 - smooth(0.0, 0.45, Math.abs(d)) : 0;
      if (vis) {
        const inn = smooth(-1, 0, d);
        const out = smooth(0, 1, d);
        const ds = vh * lay.ds;
        it.holder.scale.setScalar(ds);
        it.holder.position.set(vw * lay.dx, vh * (lay.dy + it.b.lift * lay.ds) - (1 - inn) * vh * 1.05 + out * vh * 1.25, lay.dz);
        it.shadow.scale.set(portrait ? 0.92 : 1, portrait ? 0.66 : 1, 1);
        it.shadow.position.y = portrait ? -1.9 : -2.15;
        it.shadow.material.opacity = 1 - smooth(0.05, 0.4, Math.abs(d)); // sin suelo, no hay sombra
        it.tilt.rotation.x = 0.42 - pointer.y * 0.05;
        it.spin.rotation.y = -Math.PI / 4 + Math.sin((tt / LOOP) * TAU) * 0.22 + pointer.x * 0.14 - (1 - inn) * 2.4 + out * 1.8;
        it.pins.forEach(({ pin, y }, j) => {
          pin.position.y = y + Math.sin((tt / LOOP) * TAU * 2 + j) * 0.09;
          pin.rotation.y = (tt / LOOP) * TAU + j;
        });
      }
      const m = it.flyers.length;
      it.flyers.forEach(({ o, base }, j) => {
        const u = still ? 0.45 : (tt / LOOP + j / m) % 1;
        const a = Math.min(1, u / 0.1) * Math.min(1, (1 - u) / 0.1) * on;
        o.visible = a > 0.01 && !(still && j);
        if (!o.visible) return;
        const side = j % 2 ? 1 : -1;
        const H = it.holder.position;
        A.set(H.x + side * vw * 0.05, H.y + vh * 0.16, H.z);
        B.copy(phone.group.position);
        B.y += vh * (0.02 + (j % 3) * 0.045);
        B.z = 0.35;
        C.set((A.x * 1.6 + B.x * 0.4) / 2 - vw * (portrait ? 0.1 : 0.04) + side * vw * 0.05, Math.max(A.y, B.y) + vh * (portrait ? 0.17 : 0.27), 2.4);
        const q = 1 - u;
        P.set(0, 0, 0).addScaledVector(A, q * q).addScaledVector(C, 2 * q * u).addScaledVector(B, u * u);
        o.position.copy(P);
        o.scale.setScalar(vh * (portrait ? 0.075 : 0.105) * base * Math.max(a, 0.001) * (1 - 0.35 * u));
        const flat = it.b.id === 'hotel' ? 0 : Math.PI / 2;
        o.rotation.set(flat + Math.sin(u * TAU + j) * 0.25, 0, Math.sin(u * TAU * 1 + j * 1.7) * 0.22);
        if (flat) o.rotation.order = 'ZXY';
      });
    });
    root.visible = pos > -1 && pos < n;
  }

  return { root, update, phone };
}

