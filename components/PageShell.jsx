import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { JsonLd, breadcrumb } from '../lib/seo';

// Plantilla sencilla para páginas de texto (guías, empresa, índices). Todo se pinta en el
// servidor para que lo lean Google y los buscadores con IA sin ejecutar JavaScript.
export default function PageShell({ eyebrow, title, lede, meta, crumbs, schemas = [], children, cta = true, tone, art }) {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <SiteHeader />
      <JsonLd data={breadcrumb(crumbs)} />
      {schemas.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}

      <main id="contenido" className="lp">
        <section className={tone ? `lp-hero g-hero tone-${tone}` : 'lp-hero'}>
          <div className="wrap">
            <nav className="lp-crumbs" aria-label="Estás en">
              <ol>
                {crumbs.map((c, i) => (
                  <li key={c.path}>{i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}</li>
                ))}
              </ol>
            </nav>
            {eyebrow && <p className="lp-eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {lede && <p className="lp-lede">{lede}</p>}
            {meta && <p className="lp-meta">{meta}</p>}
            {art && <img className="g-hero-art" src={`/guias/${art}.webp`} alt="" width="900" height="900" fetchPriority="high" />}
          </div>
        </section>

        {children}

        {cta && (
          <section className="lp-cta">
            <div className="wrap">
              <h2>¿Hablamos de tu proyecto?</h2>
              <p>Una videollamada de una hora, gratis y sin compromiso. Te decimos por dónde empezaríamos y cuánto costaría.</p>
              <a href="/#contacto" className="btn btn-glow">Reservar llamada</a>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
