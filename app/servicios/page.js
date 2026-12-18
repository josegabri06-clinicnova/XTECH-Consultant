import PageShell from '../../components/PageShell';
import { servicePages } from '../../lib/landing';
import { SITE, ORG_ID, pageTitle } from '../../lib/seo';

export const metadata = {
  title: pageTitle('Servicios: software a medida, automatización con IA e integraciones'),
  description:
    'Servicios de XTech Consultant para empresas de toda España: desarrollo de software a medida, automatización de procesos con IA, Power BI, CRM e integraciones y CTO externo.',
  alternates: { canonical: '/servicios' },
};

export default function ServiciosIndex() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Servicios de XTech Consultant',
    url: `${SITE}/servicios`,
    inLanguage: 'es-ES',
    publisher: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: servicePages.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/servicios/${s.slug}`, name: s.h1 })),
    },
  };
  return (
    <PageShell
      eyebrow="Servicios"
      title="Software a medida y automatización para empresas"
      lede="Somos una consultora tecnológica que desarrolla software a medida, automatiza procesos con IA y conecta los programas de tu empresa. Trabajamos en remoto para toda España, desde el diagnóstico hasta el soporte después del lanzamiento."
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
      ]}
      schemas={[schema]}
    >
      <section className="lp-section">
        <div className="wrap">
          <div className="lp-cards">
            {servicePages.map((s) => (
              <a key={s.slug} href={`/servicios/${s.slug}`} className="lp-card lp-card-link">
                <p className="lp-card-tag">{s.service}</p>
                <h2 className="lp-card-h">{s.h1}</h2>
                <p>{s.description}</p>
                <span className="lp-more" aria-hidden="true">Ver servicio →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
