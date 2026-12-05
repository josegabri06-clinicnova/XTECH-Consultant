'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from '../lib/content';
import { hotspots } from '../lib/project-scenes';
import { anchorRef, store } from '../lib/scene-store';

// Sala de proyectos: la maqueta 3D de cada proyecto sobre una plataforma que se puede girar,
// con puntos que explican qué módulo actúa en cada parte del negocio. Debajo, la ficha
// ordenada: problema, solución, cómo funciona, módulos y tecnología.
// Sin cifras ni testimonios que no sean reales.

export default function Projects() {
  const [active, setActive] = useState(projects[0].id);
  const [openHs, setOpenHs] = useState(null);
  const p = projects.find((x) => x.id === active);
  const showroom = useRef(null);
  const hsRefs = useRef({});

  const choose = (id) => {
    if (id === active) return;
    setActive(id);
    setOpenHs(null);
    store.activeProject = id;
    store.projectSpin = 0;
    store.projectChangedAt = performance.now();
  };

  // Registrar los puntos de la maqueta para que la escena 3D los coloque en pantalla.
  useEffect(() => {
    store.hotspotLayer = showroom.current;
    store.hotspotEls = hsRefs.current;
    return () => {
      store.hotspotLayer = null;
    };
  }, []);

  // Arrastrar para girar la maqueta.
  const drag = useRef(null);
  const onDown = (e) => {
    drag.current = { x: e.clientX, spin: store.projectSpin || 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    showroom.current.classList.add('is-dragging');
  };
  const onMove = (e) => {
    if (!drag.current) return;
    store.projectSpin = drag.current.spin + (e.clientX - drag.current.x) * 0.008;
  };
  const onUp = () => {
    drag.current = null;
    showroom.current?.classList.remove('is-dragging');
  };

  const mods = Object.fromEntries(p.modules.map((m) => [m.title, m.text]));
  const spots = hotspots[p.id] || [];

  return (
    <section id="proyectos" className="p4" aria-labelledby="proyectos-titulo">
      <div className="wrap p4-head">
        <div>
          <p className="eyebrow">Proyectos</p>
          <h2 id="proyectos-titulo">Del problema al resultado.</h2>
        </div>
        <p className="p4-intro">
          Elige un proyecto y gira la maqueta. Cada punto marca dónde trabaja el sistema dentro del negocio.
        </p>
      </div>

      <div className="wrap">
        <div className="p4-switch" role="tablist" aria-label="Elige un proyecto">
          {projects.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={x.id === active}
              aria-controls="proyecto-panel"
              className="p4-tab"
              onClick={() => choose(x.id)}
            >
              <span className="p4-tab-n">0{i + 1}</span>
              <span className="p4-tab-name">{x.name}</span>
              <span className="p4-tab-tag">
                {x.tag} · {x.kind}
              </span>
              <i className="p4-tab-bar" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="p4-showroom" ref={showroom}>
        <div
          className="p4-stage"
          ref={anchorRef('projects')}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-hidden="true"
        />

        <div className="wrap p4-overlay" key={p.id}>
          <p className="p4-kicker">
            {p.tag}. {p.kind}.
          </p>
          <h3 className="p4-name">{p.name}</h3>
          <p className="p4-subtitle">{p.subtitle}</p>
          {p.status && (
            <p className="p4-status">
              <i aria-hidden="true" />
              {p.status}
            </p>
          )}
        </div>

        <p className="p4-hint" aria-hidden="true">
          <span>⟲</span> Arrastra para girar
        </p>

        <div className="p4-hotspots">
          {spots.map((s, i) => (
            <button
              key={p.id + s.module}
              type="button"
              className={`hs${openHs === i ? ' is-open' : ''}`}
              ref={(el) => {
                if (!hsRefs.current[p.id]) hsRefs.current[p.id] = [];
                hsRefs.current[p.id][i] = el;
              }}
              style={{ '--d': `${0.5 + i * 0.12}s` }}
              onClick={() => setOpenHs(openHs === i ? null : i)}
              onMouseEnter={() => setOpenHs(i)}
              onMouseLeave={() => setOpenHs(null)}
              aria-expanded={openHs === i}
            >
              <i className="hs-dot" aria-hidden="true" />
              <span className="hs-label">{s.module}</span>
              <span className="hs-card">{mods[s.module]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wrap">
        <article id="proyecto-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="p4-body" key={p.id}>
          <div className="p4-ps">
            <div className="p4-card p4-problem">
              <p className="p4-label">
                <i aria-hidden="true">✕</i> El problema
              </p>
              <h4>{p.problem.title}</h4>
              <p>{p.problem.text}</p>
            </div>
            <div className="p4-arrow" aria-hidden="true">→</div>
            <div className="p4-card p4-solution">
              <p className="p4-label">
                <i aria-hidden="true">✓</i> La solución
              </p>
              <h4>{p.solution.title}</h4>
              <p>{p.solution.text}</p>
            </div>
          </div>

          <div className="p4-flow">
            <p className="p4-label">Cómo funciona</p>
            <ol>
              {p.steps.map((s, i) => (
                <li key={s.title} style={{ '--i': i }}>
                  <span className="p4-flow-n" aria-hidden="true">{i + 1}</span>
                  <p className="p4-flow-title">{s.title}</p>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="p4-bottom">
            <div>
              <p className="p4-label">Módulos</p>
              <ul className="p4-modules">
                {p.modules.map((m, i) => (
                  <li key={m.title} style={{ '--i': i }} title={m.text}>
                    {m.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p4-side">
              <p className="p4-label">Tecnología</p>
              <ul className="p4-stack" aria-label="Tecnología e integraciones">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="p4-links">
                <a href={`/proyectos/${p.slug}`} className="btn btn-glow">
                  Ver el proyecto completo
                </a>
                {p.link && (
                  <a href={p.link.href} className="text-link text-link-light" target="_blank" rel="noopener">
                    {p.link.label}
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>

        <aside className="pilot">
          <h3>Programa piloto para clínicas y restaurantes</h3>
          <p>
            Abrimos plazas para ClinicNova y GastroNova: lo instalamos en condiciones especiales y lo ajustamos a tu forma
            de trabajar a cambio de tu opinión sincera mientras lo usas.
          </p>
          <a href="#contacto" className="btn btn-light">Quiero ser piloto</a>
        </aside>
      </div>
    </section>
  );
}
