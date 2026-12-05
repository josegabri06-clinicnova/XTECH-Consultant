'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { store, emit } from '../lib/scene-store';

gsap.registerPlugin(ScrollTrigger);

const clamp = (v) => Math.min(1, Math.max(0, v));

// Un único bucle que lee el scroll y deja el resultado en el store (para la escena 3D)
// y en variables CSS (para el texto). Sin JavaScript, cada sección se ve completa.
export default function ScrollDirector() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    store.reduced = reduced;
    document.documentElement.classList.add('js-3d');

    let lenis = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: -72 } });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    }

    const onPointer = (e) => {
      store.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      store.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let lastChapter = -1;
    let lastPaused = null;
    let lastService = -1;
    const rects = (store.rects = {});

    // Cada fotograma: primero se LEEN todas las posiciones (una sola vez) y después se
    // ESCRIBE. La escena 3D usa las posiciones ya leídas (store.rects) y no vuelve a medir:
    // así el navegador no recalcula el diseño varias veces por fotograma.
    const tick = () => {
      const vh = window.innerHeight;
      const hero = document.querySelector('[data-hero]');
      const story = document.querySelector('[data-story]');
      const svcs = document.querySelectorAll('[data-service]');
      const opaque = document.querySelectorAll('[data-opaque]');

      // --- lectura
      const heroR = hero && hero.getBoundingClientRect();
      const storyR = story && story.getBoundingClientRect();
      const svcR = store.serviceHover ? null : Array.from(svcs, (el) => el.getBoundingClientRect());
      const opR = Array.from(opaque, (el) => el.getBoundingClientRect());
      for (const name in store.anchors) rects[name] = store.anchors[name].getBoundingClientRect();
      for (const name in rects) if (!store.anchors[name]) delete rects[name];
      store.hotspotLayerRect = store.hotspotLayer ? store.hotspotLayer.getBoundingClientRect() : null;

      // --- cálculo y escritura
      if (hero) {
        const span = heroR.height - vh;
        const p = reduced ? 1 : span > 0 ? clamp(-heroR.top / span) : heroR.top < 0 ? 1 : 0;
        store.hero = p;
        store.heroExit = clamp(-(heroR.bottom - vh) / vh);
        hero.style.setProperty('--p', p.toFixed(4));
      }

      if (story) {
        const span = storyR.height - vh;
        const p = span > 0 ? clamp(-storyR.top / span) : storyR.top < 0 ? 1 : 0;
        store.story = p;
        story.style.setProperty('--p', p.toFixed(4));
        const ch = Math.min(2, Math.floor(p * 3 * 0.999));
        if (ch !== lastChapter) {
          lastChapter = ch;
          store.chapter = ch;
          story.dataset.chapter = String(ch);
        }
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

      // Pausar el render 3D cuando una sección opaca ocupa toda la pantalla.
      const paused = opR.some((r) => r.top <= 0 && r.bottom >= vh);
      if (paused !== lastPaused) {
        lastPaused = paused;
        store.paused = paused;
        emit('paused');
      }
    };
    // Va en el mismo reloj que el scroll suave, justo después de él.
    gsap.ticker.add(tick);
    tick();

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onPointer);
      if (lenis) lenis.destroy();
    };
  }, []);

  return null;
}
