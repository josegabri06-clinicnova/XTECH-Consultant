'use client';

import { hero, projects } from '../lib/content';
import { anchorRef } from '../lib/scene-store';
import { Phone, Win } from './Shots';

const shot = (id, i = 0) => projects.find((p) => p.id === id).shots[i];

// Portada en 3D: objetos del día a día flotan desordenados (notas, tiques, facturas,
// mensajes...). Al hacer scroll se ordenan en una rejilla y se funden en el logo de XTech.
// La escena vive en components/three/Experience.jsx; aquí solo está el texto y el hueco
// (ancla) donde se coloca el logo. En móvil no hay 3D: se ven dos programas reales.
export default function Hero3D() {
  return (
    <section className="h3" data-hero aria-labelledby="hero-title">
      <div className="h3-sticky">
        <div className="h3-stage" ref={anchorRef('hero')} data-scale="0.85" />
        <img className="h3-fallback" src="/3d/hero-render.webp" alt="" width="1600" height="1200" loading="lazy" />

        <div className="wrap h3-top">
          <p className="h3-kicker">{hero.kicker}</p>
          <p className="h3-cue" aria-hidden="true">
            <span>Desliza y lo ordenamos</span>
          </p>
        </div>

        <h1 id="hero-title" className="wrap h3-title">
          <span className="h3-line">{hero.titleLines[0]}</span>{' '}
          <span className="h3-line">
            {hero.titleLines[1].replace('.', '')}
            <em>.</em>
          </span>
        </h1>

        <div className="wrap h3-foot">
          <div>
            <p className="h3-lede">{hero.lede}</p>
            <p className="h3-meta">{hero.meta}</p>
          </div>
          <div className="h3-actions">
            <a href="#contacto" className="btn btn-glow">Reservar diagnóstico</a>
            <a href="#proyectos" className="text-link text-link-light">Ver proyectos</a>
          </div>
        </div>

        <a className="h3-proof" href="#proyectos" aria-label="Ver los proyectos">
          <span className="h3-proof-devs" aria-hidden="true">
            <Win shot={shot('clinicnova')} sizes="86vw" />
            <Phone shot={shot('stayra')} />
          </span>
          <span className="h3-proof-cap">Dos de nuestros programas: agenda de una clínica y reservas de un hotel.</span>
        </a>

        <p className="h3-done" aria-hidden="true">
          Del caos <span>→</span> a un sistema.
        </p>
      </div>
    </section>
  );
}
