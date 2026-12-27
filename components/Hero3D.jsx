'use client';

import { hero } from '../lib/content';
import { anchorRef } from '../lib/scene-store';
import LoopVideo from './LoopVideo';

// Portada: los papeles, notas y mensajes de un negocio flotan desordenados y acaban formando el
// logo. En ordenador lo mueve el scroll (components/three/Experience.jsx); en móvil es un vídeo.
export default function Hero3D() {
  return (
    <section className="h3" data-hero data-scene aria-labelledby="hero-title">
      <div className="h3-sticky">
        <LoopVideo name="portada" eager />
        <div className="h3-stage" ref={anchorRef('hero')} data-scale="0.85" />

        <div className="wrap h3-copy">
          <h1 id="hero-title" className="h3-title">
            <span>{hero.titleLines[0]}</span> <span>{hero.titleLines[1]}</span>
          </h1>
          <div className="h3-foot">
            <p className="h3-lede">{hero.lede}</p>
            <div className="h3-actions">
              <a href="#contacto" className="btn btn-glow">Reservar llamada gratis</a>
              <a href="#proyectos" className="text-link text-link-light">Ver ejemplos</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
