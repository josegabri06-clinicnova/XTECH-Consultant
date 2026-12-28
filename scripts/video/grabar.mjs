// Graba las escenas en bucle para móvil y tableta (y como respaldo si el ordenador no puede con el 3D).
//   node scripts/video/grabar.mjs [escena,escena] [v|h]
//   node scripts/video/grabar.mjs iconos          → iconos sueltos de los servicios (webp transparente)
//   node scripts/video/grabar.mjs guias           → dibujos de las guías (public/guias, webp transparente)
// Necesita ffmpeg y Playwright (npm i -D playwright). La fuente Outfit se pasa en OUTFIT=/ruta.woff2
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)('playwright');

const root = path.resolve(import.meta.dirname, '../..');
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u === '/font.woff2' ? process.env.OUTFIT : path.join(root, u);
  fs.readFile(f, (e, d) => {
    if (e) { s.statusCode = 404; return s.end(); }
    s.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream');
    s.end(d);
  });
}).listen(0);
const port = srv.address().port;
const FPS = 30;
const SIZES = { v: [1080, 1920], h: [1600, 1000] };
const scenes = (process.argv[2] || 'portada,hotel,apartamentos,clinica,restaurante').split(',');
const forms = process.argv[3] ? [process.argv[3]] : ['v', 'h'];
const outDir = process.env.OUT || path.join(root, 'public/video');
fs.mkdirSync(outDir, { recursive: true });

const b = await chromium.launch({ executablePath: process.env.CH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
if (scenes[0] === 'iconos') {
  const p = await b.newPage({ viewport: { width: 400, height: 400 } });
  await p.goto(`http://localhost:${port}/scripts/video/render.html?esc=hotel&w=720&h=720`);
  await p.waitForFunction(() => document.title === 'ok', null, { timeout: 120000 });
  for (const id of ['soft', 'auto', 'crm', 'data', 'route']) {
    const d = await p.evaluate((i) => window.icon(i), id);
    fs.writeFileSync(`/tmp/icono-${id}.png`, Buffer.from(d.slice(22), 'base64'));
    await new Promise((r) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', `/tmp/icono-${id}.png`, '-vf', 'scale=240:240:flags=lanczos', '-c:v', 'libwebp', '-quality', '86', path.join(outDir, `icono-${id}.webp`)]).on('close', r));
  }
  await b.close();
  srv.close();
  process.exit();
}
if (scenes[0] === 'guias') {
  const p = await b.newPage({ viewport: { width: 400, height: 400 } });
  await p.goto(`http://localhost:${port}/scripts/video/render.html?esc=hotel&w=1400&h=1400`);
  await p.waitForFunction(() => document.title === 'ok', null, { timeout: 120000 });
  const dir = path.join(outDir, '../guias');
  fs.mkdirSync(dir, { recursive: true });
  for (const id of ['coste', 'decidir', 'elegir', 'automatizar']) {
    const d = await p.evaluate((i) => window.art(i), id);
    fs.writeFileSync(`/tmp/guia-${id}.png`, Buffer.from(d.slice(22), 'base64'));
    await new Promise((r) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', `/tmp/guia-${id}.png`, '-vf', 'scale=900:900:flags=lanczos', '-c:v', 'libwebp', '-quality', '84', path.join(dir, `${id}.webp`)]).on('close', r));
  }
  await b.close();
  srv.close();
  process.exit();
}
for (const form of forms) for (const esc of scenes) {
  const [w, h] = SIZES[form];
  const p = await b.newPage({ viewport: { width: 400, height: 400 } });
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto(`http://localhost:${port}/scripts/video/render.html?esc=${esc}&w=${w}&h=${h}`);
  await p.waitForFunction(() => document.title === 'ok', null, { timeout: 120000 });
  const loop = await p.evaluate(() => window.LOOP);
  const n = Math.round(loop * FPS);
  const file = path.join(outDir, `${esc}-${form}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', process.env.PRESET || 'medium', '-crf', process.env.CRF || '26', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-g', '60', '-movflags', '+faststart', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const d = await p.evaluate((t) => window.frame(t), i / FPS);
    if (!ff.stdin.write(Buffer.from(d.slice(23), 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  // fotograma fijo: se ve mientras carga, y se queda si el móvil no deja reproducir (ahorro de batería)
  const still = await p.evaluate(() => window.frame(0, 1));
  fs.writeFileSync(`/tmp/${esc}-${form}.jpg`, Buffer.from(still.slice(23), 'base64'));
  await new Promise((r) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', `/tmp/${esc}-${form}.jpg`, '-vf', form === 'v' ? 'scale=810:-2:flags=lanczos' : 'scale=1280:-2:flags=lanczos', '-c:v', 'libwebp', '-quality', '78', path.join(outDir, `${esc}-${form}.webp`)]).on('close', r));
  console.log(esc, form, `${n} fotogramas`, `${Math.round((Date.now() - t0) / 1000)} s`, `${Math.round(fs.statSync(file).size / 1024)} KB`);
  await p.close();
}
await b.close();
srv.close();
