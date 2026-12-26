'use client';

import { useState } from 'react';
import { services } from '../lib/content';
import { anchorRef, store } from '../lib/scene-store';
import { serviceSlugByTitle } from '../lib/landing';
import { isLite } from '../lib/lite';

// "Software a medida" → "software a medida", pero CRM, IA o CTO se quedan en mayúsculas.
const inSentence = (t) => (/^[A-ZÁÉÍÓÚ]{2}/.test(t) ? t : t[0].toLowerCase() + t.slice(1));

// Servicios: el logo en 3D rodeado de un icono por servicio. El anillo gira para traer
// delante el servicio que estás leyendo (o el que tienes bajo el ratón).
function setActive(i) {
  store.activeService = i;
  document.querySelectorAll('[data-service]').forEach((el, k) => el.classList.toggle('is-active', k === i));
}

export default function Services3D() {
  // En móvil la lista es un acordeón: se toca un servicio y se abre su explicación.
  const [open, setOpen] = useState(0);

  return (
    <section id="servicios" className="v3" aria-labelledby="servicios-titulo">
      <div className="wrap v3-grid">
        <div className="v3-stage-col">
          <div className="v3-stage" ref={anchorRef('services')} data-scale="0.55" aria-hidden="true" />
        </div>
        <div className="v3-copy">
          <h2 id="servicios-titulo">Qué hacemos por tu empresa.</h2>
          <p className="v3-intro">
            Somos una consultora tecnológica que trabaja en remoto con pymes de toda España y de otros países. Hacemos cinco
            cosas:
          </p>
          <div className="v3-list">
            {services.map((s, i) => (
              <article
                key={s.title}
                className={`v3-item${open === i ? ' is-open' : ''}`}
                data-service
                tabIndex={0}
                onClick={() => isLite() && setOpen(open === i ? -1 : i)}
                onKeyDown={(e) => e.key === 'Enter' && e.target === e.currentTarget && isLite() && setOpen(open === i ? -1 : i)}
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
                    <a className="v3-link" tabIndex={0} onClick={(e) => e.stopPropagation()} href={`/servicios/${serviceSlugByTitle[s.title]}`}>
                      Más sobre {inSentence(s.title)} →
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
