import { notFound } from 'next/navigation';
import { pageTitle } from '../../../lib/seo';
import Landing, { SITE, ORG_ID } from '../../../components/Landing';
import { sectorPages } from '../../../lib/landing';
import { projects } from '../../../lib/content';
import { servicePages } from '../../../lib/landing';
import Prose from '../../../components/Prose';

export function generateStaticParams() {
  return sectorPages.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = sectorPages.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: pageTitle(s.title),
    description: s.description,
    alternates: { canonical: `/sectores/${s.slug}` },
    openGraph: { title: `${s.title} · XTech Consultant`, description: s.description, url: `/sectores/${s.slug}` },
  };
}

export default function SectorPage({ params }) {
  const s = sectorPages.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const p = projects.find((x) => x.id === s.project);
  const modules = s.modules || (p ? p.modules.map((m) => ({ t: m.title, d: m.text })) : []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE}/sectores/${s.slug}#software`,
    name: s.product,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: s.description,
    url: `${SITE}/sectores/${s.slug}`,
    inLanguage: 'es-ES',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    featureList: modules.map((m) => m.t),
  };

  const others = sectorPages.filter((x) => x.slug !== s.slug);
  const steps = s.steps || p?.steps || [];
  const related = (s.services || []).map((slug) => servicePages.find((x) => x.slug === slug)).filter(Boolean);

  return (
    <Landing
      kind={`Sector · ${s.product}`}
      page={s}
      schema={schema}
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Sectores', path: '/sectores' },
        { name: s.h1, path: `/sectores/${s.slug}` },
      ]}
    >
      <section className="lp-section">
        <div className="wrap lp-two">
          <div>
            <h2>Lo que resolvemos</h2>
            <ul className="lp-checks lp-checks-x">
              {s.problems.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Qué es {s.product}</h2>
            <p className="lp-text">{s.description}</p>
            {p?.status && <p className="lp-status">{p.status}</p>}
          </div>
        </div>
      </section>

      {steps.length > 0 && (
        <section className="lp-section lp-alt">
          <div className="wrap">
            <h2>Cómo funciona {s.product}</h2>
            <ol className="lp-steps lp-steps-4">
              {steps.map((st, i) => (
                <li key={st.title}>
                  <span className="lp-step-n">{i + 1}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {s.sections?.length > 0 && (
        <section className="lp-section lp-section-prose">
          <div className="wrap">
            <Prose sections={s.sections} fold />
          </div>
        </section>
      )}

      <section className="lp-section lp-alt">
        <div className="wrap">
          <h2>Funciones de {s.product}</h2>
          <div className="lp-cards">
            {modules.map((m) => (
              <div key={m.t} className="lp-card">
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </div>
            ))}
          </div>
          <p className="lp-others">
            Otros sectores:{' '}
            {others.map((o, i) => (
              <span key={o.slug}>
                {i > 0 && ' · '}
                <a href={`/sectores/${o.slug}`}>{o.h1}</a>
              </span>
            ))}
          </p>
          {related.length > 0 && (
            <p className="lp-others">
              Servicios relacionados:{' '}
              {related.map((o, i) => (
                <span key={o.slug}>
                  {i > 0 && ' · '}
                  <a href={`/servicios/${o.slug}`}>{o.service}</a>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>
    </Landing>
  );
}
