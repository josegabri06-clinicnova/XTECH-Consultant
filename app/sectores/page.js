import PageShell from '../../components/PageShell';
import { sectorPages } from '../../lib/landing';
import { SITE, ORG_ID } from '../../lib/seo';

export const metadata = {
  title: 'Software por sectores: clínicas, restaurantes y hoteles',
  description:
    'Software de XTech Consultant para sectores concretos: ClinicNova para clínicas, GastroNova para restaurantes y Stayra OS para hoteles. Adaptables a cada negocio.',
  alternates: { canonical: '/sectores' },
};

export default function SectoresIndex() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Software por sectores',
    url: `${SITE}/sectores`,
    inLanguage: 'es-ES',
    publisher: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: sectorPages.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/sectores/${s.slug}`, name: `${s.h1} · ${s.product}` })),
    },
  };
  return (
    <PageShell
      eyebrow="Sectores"
      title="Software para cada sector"
      lede="Además del desarrollo a medida, tenemos software propio para sectores con problemas muy concretos. Lo instalamos y lo adaptamos a cada negocio."
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Sectores', path: '/sectores' },
      ]}
      schemas={[schema]}
    >
      <section className="lp-section">
        <div className="wrap">
          <div className="lp-cards">
            {sectorPages.map((s) => (
              <a key={s.slug} href={`/sectores/${s.slug}`} className="lp-card lp-card-link">
                <p className="lp-card-tag">{s.product}</p>
                <h2 className="lp-card-h">{s.h1}</h2>
                <p>{s.description}</p>
                <span className="lp-more" aria-hidden="true">Ver {s.product} →</span>
              </a>
            ))}
          </div>
          <p className="lp-others">
            ¿Tu sector no está aquí? Desarrollamos <a href="/servicios/software-a-medida">software a medida</a> para cualquier empresa.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
