import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { method, projects } from '../lib/content';
import { JsonLd, breadcrumb, faqPage, SITE, ORG_ID } from '../lib/seo';
import { guias } from '../lib/guias';

// Plantilla de las páginas de servicio y de sector. Todo el texto va en el HTML del servidor
// (lo leen Google y los buscadores con IA sin ejecutar JavaScript).
export default function Landing({ kind, page, crumbs, schema, children }) {
  const related = (page.projects || (page.project ? [page.project] : []))
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);
  const guides = (page.guides || []).map((slug) => guias.find((g) => g.slug === slug)).filter(Boolean);

  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <SiteHeader />
      <JsonLd data={breadcrumb(crumbs)} />
      {schema && <JsonLd data={schema} />}
      {page.faq?.length > 0 && <JsonLd data={faqPage(page.faq)} />}

      <main id="contenido" className="lp">
        <section className="lp-hero">
          <div className="wrap">
            <nav className="lp-crumbs" aria-label="Estás en">
              <ol>
                {crumbs.map((c, i) => (
                  <li key={c.path}>{i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}</li>
                ))}
              </ol>
            </nav>
            <p className="lp-eyebrow">{kind}</p>
            <h1>{page.h1}</h1>
            <p className="lp-lede">{page.lede}</p>
            <div className="lp-actions">
              <a href="/#contacto" className="btn btn-glow">Reservar diagnóstico gratis</a>
              {related[0] && (
                <a href={`/proyectos/${related[0].slug}`} className="text-link text-link-light">
                  Ver {related[0].name}
                </a>
              )}
            </div>
          </div>
        </section>

        {children}

        {related.length > 0 && (
          <section className="lp-section">
            <div className="wrap">
              <h2>Proyectos reales relacionados</h2>
              <div className="lp-cards">
                {related.map((p) => (
                  <a key={p.id} href={`/proyectos/${p.slug}`} className="lp-card lp-card-link">
                    <p className="lp-card-tag">
                      {p.tag} · {p.kind}
                    </p>
                    <h3>{p.name}</h3>
                    <p>{p.subtitle}</p>
                    <span className="lp-more" aria-hidden="true">Ver proyecto →</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="lp-section lp-alt">
          <div className="wrap">
            <h2>Cómo trabajamos</h2>
            <ol className="lp-steps">
              {method.map((m, i) => (
                <li key={m.title}>
                  <span className="lp-step-n">{i + 1}</span>
                  <h3>{m.title}</h3>
                  <p className="lp-step-when">{m.when}</p>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {page.faq?.length > 0 && (
          <section className="lp-section">
            <div className="wrap lp-faq">
              <h2>Preguntas frecuentes</h2>
              <div>
                {page.faq.map((f) => (
                  <details key={f.q} className="lp-faq-item">
                    <summary>
                      <h3>{f.q}</h3>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {guides.length > 0 && (
          <section className="lp-section lp-alt">
            <div className="wrap">
              <h2>Guías relacionadas</h2>
              <div className="lp-cards">
                {guides.map((g) => (
                  <a key={g.slug} href={`/guias/${g.slug}`} className="lp-card lp-card-link">
                    <p className="lp-card-tag">Guía</p>
                    <h3>{g.h1}</h3>
                    <p>{g.description}</p>
                    <span className="lp-more" aria-hidden="true">Leer la guía →</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="lp-cta">
          <div className="wrap">
            <h2>Cuéntanos dónde se atasca tu equipo.</h2>
            <p>Una videollamada de una hora, gratis y sin compromiso. Te decimos por dónde empezaríamos y cuánto costaría.</p>
            <a href="/#contacto" className="btn btn-glow">Reservar diagnóstico</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export { SITE, ORG_ID };
