import { projects } from '../lib/content';
import Shots from './Shots';
import ProjectTabs from './ProjectTabs';

const tabs = projects.map((p) => ({ slug: p.slug, label: p.tab }));

// Proyectos con capturas de las aplicaciones de verdad: qué es, cómo se hacía antes y qué
// cambia. El detalle (módulos, pasos, tecnología) está en la página de cada proyecto.
export default function Projects() {
  return (
    <section id="proyectos" className="pj" aria-labelledby="proyectos-titulo">
      <div className="wrap">
        <div className="pj-head">
          <h2 id="proyectos-titulo">Esto es lo que hemos construido.</h2>
          <p>
            Son las pantallas de cada programa. En los paneles internos los nombres y los datos son de ejemplo, para no
            enseñar los de ningún cliente.
          </p>
        </div>

        <ProjectTabs items={tabs} />

        <div className="pj-list">
          {projects.map((p) => (
            <article key={p.id} id={`proyecto-${p.slug}`} className="pj-item">
              <a className="pj-media" href={`/proyectos/${p.slug}`} tabIndex={-1} aria-hidden="true">
                <Shots project={p} />
              </a>
              <div className="pj-copy">
                <p className="pj-who">{p.who}</p>
                <h3>{p.name}</h3>
                <p className="pj-short">{p.short}</p>
                <dl className="pj-ba">
                  <div>
                    <dt>Antes</dt>
                    <dd>{p.before}</dd>
                  </div>
                  <div className="is-now">
                    <dt>Ahora</dt>
                    <dd>{p.now}</dd>
                  </div>
                </dl>
                <p className="pj-links">
                  <a href={`/proyectos/${p.slug}`} className="text-link text-link-light">
                    Ver {p.name} por dentro
                  </a>
                  {p.link && (
                    <a href={p.link.href} className="text-link text-link-light" target="_blank" rel="noopener">
                      {p.link.label}
                    </a>
                  )}
                </p>
              </div>
            </article>
          ))}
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
