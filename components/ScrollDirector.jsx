'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { store, emit } from '../lib/scene-store';

gsap.registerPlugin(ScrollTrigger);

const clamp = (v) => Math.min(1, Math.max(0, v));

// Progreso de una sección con contenido "sticky": 0 cuando su parte superior toca la de la
// pantalla y 1 cuando su parte inferior llega a la de la pantalla.
function stickyProgress(el) {
  const r = el.getBoundingClientRect();
  const span = r.height - window.innerHeight;
  return span > 0 ? clamp(-r.top / span) : r.top < 0 ? 1 : 0;
}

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

    let raf = 0;
    let lastChapter = -1;
    let lastPaused = null;
    let lastService = -1;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const vh = window.innerHeight;

      const hero = document.querySelector('[data-hero]');
      if (hero) {
        const p = reduced ? 1 : stickyProgress(hero);
        store.hero = p;
        const r = hero.getBoundingClientRect();
        store.heroExit = clamp(-(r.bottom - vh) / vh);
        hero.style.setProperty('--p', p.toFixed(4));
      }

      const story = document.querySelector('[data-story]');
      if (story) {
        const p = stickyProgress(story);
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
      const svcs = document.querySelectorAll('[data-service]');
      if (svcs.length && !store.serviceHover) {
        let best = -1;
        let bestD = Infinity;
        svcs.forEach((el, i) => {
          const r = el.getBoundingClientRect();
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
      let paused = false;
      document.querySelectorAll('[data-opaque]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 0 && r.bottom >= vh) paused = true;
      });
      if (paused !== lastPaused) {
        lastPaused = paused;
        store.paused = paused;
        emit('paused');
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      if (lenis) lenis.destroy();
    };
  }, []);

  return null;
}
