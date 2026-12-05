'use client';

import { useState } from 'react';
import { projects } from '../lib/content';
import { anchorRef, store } from '../lib/scene-store';

// Selección de proyectos: del problema al resultado. Sin cifras ni testimonios que no sean reales.
export default function Projects() {
  const [active, setActive] = useState(projects[0].id);
  const p = projects.find((x) => x.id === active);
  const choose = (id) => {
    setActive(id);
    store.activeProject = id;
  };

  return (
    <section id="proyectos" className="projects" aria-labelledby="proyectos-titulo">
      <div className="wrap">
        <div className="projects-head">
          <h2 id="proyectos-titulo">Del problema al resultado.</h2>
          <div className="projects-tabs" role="tablist" aria-label="Elige un proyecto">
            {projects.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={x.id === active}
                aria-controls="proyecto-panel"
                className="projects-tab"
                onClick={() => choose(x.id)}
              >
                {x.name}
              </button>
            ))}
          </div>
        </div>

        <div className="p3-grid">
        <div className="p3-stage-col" aria-hidden="true">
          <div className="p3-stage" ref={anchorRef('projects')} />
          <p className="p3-caption">{p.name} · {p.tag}</p>
        </div>
        <article id="proyecto-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="project" key={p.id}>
          <header className="project-top">
            <p className="project-tag">
              {p.tag}. {p.kind}.
            </p>
            <h3 className="project-name">{p.name}</h3>
            <p className="project-subtitle">{p.subtitle}</p>
            {p.status && <p className="project-status">{p.status}</p>}
          </header>

          <div className="project-ps">
            <div>
              <p className="project-label">El problema</p>
              <h4>{p.problem.title}</h4>
              <p>{p.problem.text}</p>
            </div>
            <div>
              <p className="project-label">La solución</p>
              <h4>{p.solution.title}</h4>
              <p>{p.solution.text}</p>
            </div>
          </div>

          <ol className="project-flow">
            {p.steps.map((s, i) => (
              <li key={s.title}>
                <span className="project-flow-n" aria-hidden="true">{i + 1}</span>
                <p className="project-flow-title">{s.title}</p>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="project-bottom">
            <ul className="project-stack" aria-label="Tecnología e integraciones">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={`/proyectos/${p.slug}`} className="btn btn-light">
                Ver el proyecto completo
              </a>
              {p.link && (
                <a href={p.link.href} className="text-link text-link-light" target="_blank" rel="noopener">
                  {p.link.label}
                </a>
              )}
            </div>
          </div>
        </article>
        </div>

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
