'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { symbolPieces, symbolViewBox } from '../lib/logo-pieces';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Pantalla de entrada: el logo se monta pieza a pieza en el centro. Al hacer scroll, la web
// sube por encima de esta pantalla, que se queda fija y se apaga detrás.
// Sin animaciones, es simplemente la primera pantalla con el logo.

const from = {
  left: { x: -90, y: -90 },
  right: { x: 90, y: 90 },
  short: { x: -90, y: 90 },
  accent: { x: 140, y: 0 },
};

export default function Intro() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const section = root.current;
        const q = (s) => section.querySelectorAll(s);

        // Montaje del logo al abrir la web: una sola coreografía.
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.2 });
        q('.intro-piece').forEach((el, i) => {
          const id = el.dataset.piece;
          intro.from(el, { ...from[id], opacity: 0, duration: 1.1 }, id === 'accent' ? 0.7 : i * 0.12);
        });
        intro
          .from(q('.intro-word'), { y: 24, opacity: 0, duration: 0.9 }, 0.9)
          .from(q('.intro-tag, .intro-cue'), { y: 12, opacity: 0, duration: 0.8, stagger: 0.12 }, 1.15)
          .from(q('.intro-halo'), { scale: 0.6, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0);

        // Al hacer scroll, la web sube por encima y el logo se aleja.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=100%',
              pin: true,
              pinSpacing: false,
              scrub: 0.5,
            },
          })
          .to(q('.intro-mark'), { scale: 0.72, y: -40, opacity: 0.15, ease: 'power2.in' }, 0)
          .to(q('.intro-halo'), { scale: 1.5, opacity: 0, ease: 'none' }, 0)
          .to(q('.intro-cue'), { opacity: 0, duration: 0.2 }, 0);
      });
    },
    { scope: root }
  );

  return (
    <section className="intro" ref={root} aria-label="XTech Consultant">
      <div className="intro-halo" aria-hidden="true" />
      <div className="intro-mark">
        <svg className="intro-symbol" viewBox={symbolViewBox} role="img" aria-label="XTech Consultant">
          {symbolPieces.map((p) => (
            <path
              key={p.id}
              className="intro-piece"
              data-piece={p.id}
              d={p.d}
              fill={p.accent ? '#4B4AE4' : '#F6F6F1'}
              fillRule="evenodd"
            />
          ))}
        </svg>
        <img className="intro-word" src="/brand/xtech-wordmark-light.svg" alt="" width="658" height="238" />
      </div>
      <p className="intro-tag">Consultoría tecnológica para pymes</p>
      <p className="intro-cue" aria-hidden="true">Desliza</p>
    </section>
  );
}
