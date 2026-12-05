'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from '../lib/content';
import { hotspots } from '../lib/project-scenes';
import { anchorRef, store, subscribe } from '../lib/scene-store';

// Proyectos como recorrido: la maqueta 3D se queda fija a un lado y, al hacer scroll,
// cuando terminas de leer un proyecto pasa sola al siguiente. Cada pestaña muestra cuánto
// llevas leído y al final de cada proyecto hay un adelanto del siguiente.
// Sin cifras ni testimonios que no sean reales.

function scrollToProject(slug) {
  const el = document.getElementById(`proyecto-${slug}`);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -96, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Projects() {
  const [active, setActive] = useState(projects[0].id);
  const [openHs, setOpenHs] = useState(null);
  const layer = useRef(null);
  const hsRefs = useRef({});

  useEffect(() => {
    store.hotspotLayer = layer.current;
    store.hotspotEls = hsRefs.current;
    const unsub = subscribe((type) => {
      if (type === 'project') {
        setActive(store.activeProject);
        setOpenHs(null);
      }
    });
    return () => {
      unsub();
      store.hotspotLayer = null;
    };
  }, []);

  // Arrastrar para girar la maqueta.
  const drag = useRef(null);
  const onDown = (e) => {
    drag.current = { x: e.clientX, spin: store.projectSpin || 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    layer.current?.classList.add('is-dragging');
  };
  const onMove = (e) => {
    if (!drag.current) return;
    store.projectSpin = drag.current.spin + (e.clientX - drag.current.x) * 0.008;
  };
  const onUp = () => {
    drag.current = null;
    layer.current?.classList.remove('is-dragging');
  };

  const p = projects.find((x) => x.id === active);
  const mods = Object.fromEntries(p.modules.map((m) => [m.title, m.text]));
  const spots = hotspots[p.id] || [];
  const index = projects.findIndex((x) => x.id === active);

  return (
    <section id="proyectos" className="p5" aria-labelledby="proyectos-titulo">
      <div className="wrap p4-head">
        <div>
          <p className="eyebrow">Proyectos</p>
          <h2 id="proyectos-titulo">Del problema al resultado.</h2>
        </div>
        <p className="p4-intro">
          Tres proyectos, uno detrás de otro. Sigue bajando y la maqueta cambia contigo; gírala para ver dónde trabaja
          cada parte del sistema.
        </p>
      </div>

      <div className="wrap p5-grid">
        {/* Columna fija: pestañas con progreso de lectura y la maqueta 3D */}
        <div className="p5-side">
          <nav className="p5-switch" aria-label="Proyectos">
            {projects.map((x, i) => (
              <button
                key={x.id}
                type="button"
                className="p5-tab"
                data-project-tab
                aria-current={x.id === active ? 'true' : undefined}
                onClick={() => scrollToProject(x.slug)}
              >
                <span className="p5-tab-n">0{i + 1}</span>
                <span className="p5-tab-name">{x.name}</span>
                <i className="p5-tab-track" aria-hidden="true">
                  <b />
                </i>
              </button>
            ))}
          </nav>

          <div className="p5-stage-wrap" ref={layer}>
            <div
              className="p5-stage"
              ref={anchorRef('projects')}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              aria-hidden="true"
            />
            <p className="p5-counter" aria-hidden="true" key={p.id}>
              <span>0{index + 1}</span> / 0{projects.length}
              <em>{p.tag}</em>
            </p>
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
        </div>

        {/* Los tres proyectos, uno detrás de otro */}
        <div className="p5-list">
          {projects.map((x, i) => {
            const next = projects[i + 1];
            return (
              <article key={x.id} id={`proyecto-${x.slug}`} className="p5-body" data-project-body={x.id}>
                {/* En móvil cada proyecto lleva su propio hueco para la maqueta */}
                <div className="p5-stage-m" ref={anchorRef(`projects:${x.id}`)} aria-hidden="true" />

                <header className="p5-top">
                  <p className="p4-kicker">
                    <span className="p5-num">0{i + 1}</span> {x.tag}. {x.kind}.
                  </p>
                  <h3 className="p4-name">{x.name}</h3>
                  <p className="p4-subtitle">{x.subtitle}</p>
                  {x.status && (
                    <p className="p4-status">
                      <i aria-hidden="true" />
                      {x.status}
                    </p>
                  )}
                </header>

                <div className="p5-ps">
                  <div className="p4-card p4-problem">
                    <p className="p4-label">
                      <i aria-hidden="true">✕</i> El problema
                    </p>
                    <h4>{x.problem.title}</h4>
                    <p>{x.problem.text}</p>
                  </div>
                  <div className="p4-card p4-solution">
                    <p className="p4-label">
                      <i aria-hidden="true">✓</i> La solución
                    </p>
                    <h4>{x.solution.title}</h4>
                    <p>{x.solution.text}</p>
                  </div>
                </div>

                <div className="p4-flow">
                  <p className="p4-label">Cómo funciona</p>
                  <ol>
                    {x.steps.map((s, k) => (
                      <li key={s.title} style={{ '--i': k }}>
                        <span className="p4-flow-n" aria-hidden="true">{k + 1}</span>
                        <p className="p4-flow-title">{s.title}</p>
                        <p>{s.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="p5-more">
                  <p className="p4-label">Módulos</p>
                  <ul className="p4-modules">
                    {x.modules.map((m, k) => (
                      <li key={m.title} style={{ '--i': k }} title={m.text}>
                        {m.title}
                      </li>
                    ))}
                  </ul>
                  <ul className="p4-stack" aria-label="Tecnología e integraciones">
                    {x.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="p4-links">
                    <a href={`/proyectos/${x.slug}`} className="btn btn-glow">
                      Ver el proyecto completo
                    </a>
                    {x.link && (
                      <a href={x.link.href} className="text-link text-link-light" target="_blank" rel="noopener">
                        {x.link.label}
                      </a>
                    )}
                  </div>
                </div>

                {next ? (
                  <button type="button" className="p5-next" onClick={() => scrollToProject(next.slug)}>
                    <span className="p5-next-label">Siguiente proyecto · 0{i + 2}</span>
                    <span className="p5-next-name">{next.name}</span>
                    <span className="p5-next-tag">{next.subtitle.split('.')[0]}.</span>
                    <span className="p5-next-arrow" aria-hidden="true">↓</span>
                  </button>
                ) : (
                  <a href="#contacto" className="p5-next p5-next-end">
                    <span className="p5-next-label">Has visto los tres</span>
                    <span className="p5-next-name">¿Hablamos del tuyo?</span>
                    <span className="p5-next-tag">Una videollamada de una hora, gratis, para ver por dónde empezar.</span>
                    <span className="p5-next-arrow" aria-hidden="true">→</span>
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className="wrap">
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
