import { notFound } from 'next/navigation';
import Landing, { SITE, ORG_ID } from '../../../components/Landing';
import { sectorPages } from '../../../lib/landing';
import { projects } from '../../../lib/content';

export function generateStaticParams() {
  return sectorPages.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = sectorPages.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: s.title,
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

  return (
    <Landing
      kind={`Sector · ${s.product}`}
      page={s}
      schema={schema}
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Sectores', path: '/#proyectos' },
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
        </div>
      </section>
    </Landing>
  );
}
