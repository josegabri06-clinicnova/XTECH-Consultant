'use client';

import { services } from '../lib/content';
import { serviceSlugByTitle } from '../lib/landing';
import { anchorRef, store } from '../lib/scene-store';

const ICONS = ['soft', 'auto', 'crm', 'data', 'route']; // mismo orden que lib/content.js → services

// Qué hacemos: cinco líneas en grande. En ordenador, el icono 3D de la que está activa se
// adelanta (con el scroll o con el ratón); en móvil cada línea lleva su icono al lado.
export default function Services() {
  const hover = (i) => () => {
    store.serviceHover = i >= 0;
    if (i < 0) return;
    store.activeService = i;
    document.querySelectorAll('[data-service]').forEach((el, k) => el.classList.toggle('is-active', k === i));
  };

  return (
    <section id="servicios" className="svc" data-after-scenes data-dark aria-labelledby="servicios-titulo">
      <div className="svc-stage" aria-hidden="true">
        <div ref={anchorRef('services')} />
      </div>
      <div className="wrap svc-body">
        <h2 id="servicios-titulo">Qué hacemos</h2>
        <ul className="svc-list" onMouseLeave={hover(-1)}>
          {services.map((s, i) => (
            <li key={s.title} data-service className={i === 0 ? 'is-active' : undefined} onMouseEnter={hover(i)}>
              <a href={`/servicios/${serviceSlugByTitle[s.title]}`}>
                <img src={`/video/icono-${ICONS[i]}.webp`} alt="" width="240" height="240" loading="lazy" decoding="async" />
                <h3>{s.title}</h3>
                <p>{s.lead}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
