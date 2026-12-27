import Lenis from 'lenis';
import { store, emit } from './scene-store';

const TONES = ['hotel', 'apartamentos', 'clinica', 'restaurante'];
const clamp = (v) => Math.min(1, Math.max(0, v));

// Un único bucle que lee el scroll y deja el resultado en el store (para la escena 3D)
// y en variables CSS (para el texto). Sin JavaScript, cada sección se ve completa.
// Solo se descarga en ordenador (ver components/ScrollDirector.jsx).
export function start() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  store.reduced = reduced;
  document.documentElement.classList.add('js-3d');

  let lenis = null;
  if (!reduced) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: true });
    window.__lenis = lenis;
  }

  const onPointer = (e) => {
    store.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    store.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let lastPaused = null;
  let lastService = -1;
  const rects = (store.rects = {});

  // Cada fotograma: primero se LEEN todas las posiciones (una sola vez) y después se
  // ESCRIBE. La escena 3D usa las posiciones ya leídas (store.rects) y no vuelve a medir:
  // así el navegador no recalcula el diseño varias veces por fotograma.
  const tick = () => {
    const vh = window.innerHeight;
    const hero = document.querySelector('[data-hero]');
    const svcs = document.querySelectorAll('[data-service]');
    const opaque = document.querySelectorAll('[data-opaque]');
    const biz = document.querySelectorAll('[data-biz], [data-dark]'); // cuatro negocios + servicios
    const tones = document.querySelectorAll('.tone');
    const copies = document.querySelectorAll('.biz-copy');

    // --- lectura
    const heroR = hero && hero.getBoundingClientRect();
    const svcR = store.serviceHover ? null : Array.from(svcs, (el) => el.getBoundingClientRect());
    const opR = Array.from(opaque, (el) => el.getBoundingClientRect());
    const bizR = Array.from(biz, (el) => el.getBoundingClientRect().top);
    for (const name in store.anchors) rects[name] = store.anchors[name].getBoundingClientRect();
    for (const name in rects) if (!store.anchors[name]) delete rects[name];

    // --- cálculo y escritura
    if (hero) {
      const span = heroR.height - vh;
      const p = reduced ? 1 : span > 0 ? clamp(-heroR.top / span) : heroR.top < 0 ? 1 : 0;
      store.hero = p;
      store.heroExit = clamp(-(heroR.bottom - vh) / vh);
      hero.style.setProperty('--p', p.toFixed(4));
    }

    // Servicio activo: el que está más cerca del centro (si no hay uno con el ratón encima).
    if (svcR && svcR.length) {
      let best = -1;
      let bestD = Infinity;
      svcR.forEach((r, i) => {
        const d = Math.abs(r.top + r.height / 2 - vh * 0.5);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (best !== lastService) {
        lastService = best;
        store.activeService = best;
        svcs.forEach((el, i) => el.classList.toggle('is-active', i === best));
      }
    } else if (store.serviceHover) {
      lastService = -1;
    }

    // Negocios: cada telón sube con su sección y la escena sabe por cuál va
    // (−1 = aún no ha llegado, 0 = hotel, 1 = pisos... 4 = ya se ha ido).
    let pos = -1;
    let tone = -1;
    bizR.forEach((top, i) => {
      const k = clamp(1 - top / vh);
      pos += k;
      if (top <= 40) tone = i;
      const el = tones[i];
      if (el && el.__k !== k) {
        el.__k = k;
        el.style.transform = `translate3d(0, ${((1 - k) * 100).toFixed(3)}%, 0)`;
        el.style.visibility = k > 0 ? 'visible' : 'hidden';
        // el texto del anterior se apaga antes de cruzarse con su palabra gigante
        if (i) copies[i - 1].style.opacity = clamp(1 - k * 3.2);
      }
    });
    store.biz = pos;

    // Cabecera: transparente sobre los telones y sólida sobre las secciones claras
    const header = document.querySelector('.site-header');
    if (header) {
      header.classList.toggle('is-solid', tone >= TONES.length);
      header.dataset.tone = TONES[tone] || '';
    }

    // Pausar el render 3D cuando una sección opaca ocupa toda la pantalla.
    const paused = opR.some((r) => r.top <= 0 && r.bottom >= vh);
    if (paused !== lastPaused) {
      lastPaused = paused;
      store.paused = paused;
      emit('paused');
    }
  };
  // Un solo reloj: primero el scroll suave y justo después la lectura de posiciones.
  let id = 0;
  const loop = (t) => {
    id = requestAnimationFrame(loop);
    lenis?.raf(t);
    tick();
  };
  tick();
  id = requestAnimationFrame(loop);

  // Al llegar con un #ancla desde otra página (p. ej. /#contacto), el navegador salta antes
  // de que las secciones 3D tengan su altura final y se queda corto. Se recoloca cuando el
  // diseño ya está listo, salvo que la persona ya haya empezado a moverse por la página.
  const hash = window.location.hash.slice(1);
  let hashTimer;
  let userMoved = false;
  const onUser = () => (userMoved = true);
  const userEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  if (hash) {
    userEvents.forEach((e) => window.addEventListener(e, onUser, { passive: true, once: true }));
    const goToHash = () => {
      const el = document.getElementById(decodeURIComponent(hash));
      if (!el || userMoved) return;
      if (Math.abs(el.getBoundingClientRect().top) < 4) return;
      if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
      else window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top);
    };
    requestAnimationFrame(() => requestAnimationFrame(goToHash));
    hashTimer = setTimeout(goToHash, 700);
  }

  return () => {
    clearTimeout(hashTimer);
    userEvents.forEach((e) => window.removeEventListener(e, onUser));
    cancelAnimationFrame(id);
    window.removeEventListener('pointermove', onPointer);
    if (lenis) lenis.destroy();
    lenis = null;
  };
}
