'use client';

import { useEffect, useRef } from 'react';
import { isLite } from '../lib/lite';

// Pasos del método con una línea que avanza con el scroll y marca cada etapa al alcanzarla.
// Sin animaciones (y siempre en móvil), la línea aparece completa y todos los pasos marcados.
export default function MethodSteps({ steps }) {
  const root = useRef(null);

  useEffect(() => {
    if (isLite() || !window.matchMedia('(min-width: 1021px) and (prefers-reduced-motion: no-preference)').matches) return;
    let tween;
    let cancelled = false;
    const list = root.current;
    const items = Array.from(list.querySelectorAll('.step'));
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      list.classList.add('is-enhanced');
      tween = gsap.fromTo(
        list.querySelector('.steps-line-fill'),
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: list,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.4,
            onUpdate: (self) => {
              const reached = Math.floor(self.progress * items.length + 0.15);
              items.forEach((el, i) => el.classList.toggle('is-reached', i < reached));
            },
          },
        }
      );
    });
    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      list.classList.remove('is-enhanced');
      items.forEach((el) => el.classList.remove('is-reached'));
    };
  }, []);

  return (
    <div className="steps-wrap" ref={root}>
      <i className="steps-line" aria-hidden="true">
        <i className="steps-line-fill" />
      </i>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-n" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p className="step-when">{s.when}</p>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
