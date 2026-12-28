import { notFound } from 'next/navigation';
import { pageTitle } from '../../../lib/seo';
import Landing, { SITE, ORG_ID } from '../../../components/Landing';
import { servicePages } from '../../../lib/landing';
import Prose from '../../../components/Prose';

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = servicePages.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: pageTitle(s.title),
    description: s.description,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: `${s.title} · XTech Consultant`, description: s.description, url: `/servicios/${s.slug}` },
  };
}

export default function ServicePage({ params }) {
  const s = servicePages.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}/servicios/${s.slug}#servicio`,
    name: s.h1,
    serviceType: s.service,
    description: s.description,
    url: `${SITE}/servicios/${s.slug}`,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'España' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.service,
      itemListElement: s.includes.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.t, description: i.d } })),
    },
  };

  const others = servicePages.filter((x) => x.slug !== s.slug);

  return (
    <Landing
      kind="Servicio"
      page={s}
      schema={schema}
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: s.service, path: `/servicios/${s.slug}` },
      ]}
    >
      <section className="lp-section">
        <div className="wrap">
          <h2>Qué incluye</h2>
          <div className="lp-incl">
            {s.includes.map((i) => (
              <details key={i.t}>
                <summary>
                  <h3>{i.t}</h3>
                </summary>
                <p>{i.d}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {s.sections?.length > 0 && (
        <section className="lp-section lp-section-prose">
          <div className="wrap">
            <Prose sections={s.sections} fold />
          </div>
        </section>
      )}

      <section className="lp-section lp-alt">
        <div className="wrap lp-two">
          <div>
            <h2>Te encaja si…</h2>
            <ul className="lp-checks">
              {s.fit.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Otros servicios</h2>
            <ul className="lp-links">
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={`/servicios/${o.slug}`}>{o.service}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Landing>
  );
}
