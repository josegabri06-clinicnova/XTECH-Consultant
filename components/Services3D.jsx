'use client';

import { services } from '../lib/content';
import { anchorRef, store } from '../lib/scene-store';
import { serviceSlugByTitle } from '../lib/landing';

// Servicios: el logo en 3D rodeado de un icono por servicio. El anillo gira para traer
// delante el servicio que estás leyendo (o el que tienes bajo el ratón).
function setActive(i) {
  store.activeService = i;
  document.querySelectorAll('[data-service]').forEach((el, k) => el.classList.toggle('is-active', k === i));
}

export default function Services3D() {
  return (
    <section id="servicios" className="v3" aria-labelledby="servicios-titulo">
      <div className="wrap v3-grid">
        <div className="v3-stage-col">
          <div className="v3-stage" ref={anchorRef('services')} data-scale="0.55" aria-hidden="true" />
        </div>
        <div className="v3-copy">
          <p className="eyebrow">Servicios</p>
          <h2 id="servicios-titulo">Qué hacemos por tu empresa.</h2>
          <p className="v3-intro">
            Somos una consultora tecnológica de Murcia. Trabajamos en remoto con pymes de España y otros países, desde el
            diagnóstico hasta el soporte después del lanzamiento.
          </p>
          <div className="v3-list">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="v3-item"
                data-service
                tabIndex={0}
                onMouseEnter={() => {
                  store.serviceHover = true;
                  setActive(i);
                }}
                onMouseLeave={() => {
                  store.serviceHover = false;
                }}
                onFocus={() => setActive(i)}
              >
                <span className="v3-n" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p className="v3-lead">{s.lead}</p>
                  <p className="v3-text">
                    {s.text}{' '}
                    <a className="v3-link" href={`/servicios/${serviceSlugByTitle[s.title]}`}>
                      Más sobre {s.title.toLowerCase()} →
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
