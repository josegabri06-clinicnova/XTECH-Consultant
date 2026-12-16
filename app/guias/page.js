import PageShell from '../../components/PageShell';
import { guias } from '../../lib/guias';
import { SITE, ORG_ID } from '../../lib/seo';

export const metadata = {
  title: 'Guías sobre software a medida y automatización para empresas',
  description:
    'Guías prácticas para empresas: cuánto cuesta un software a medida, cuándo elegirlo frente a un programa estándar, cómo elegir proveedor y qué automatizar primero.',
  alternates: { canonical: '/guias' },
};

export default function GuiasIndex() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Guías de XTech Consultant',
    url: `${SITE}/guias`,
    inLanguage: 'es-ES',
    publisher: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: guias.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/guias/${g.slug}`, name: g.h1 })),
    },
  };
  return (
    <PageShell
      eyebrow="Guías"
      title="Guías para decidir sobre tu software"
      lede="Respuestas claras a lo que nos preguntan las empresas antes de encargar un software a medida o una automatización: precios, plazos, alternativas y cómo elegir proveedor."
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Guías', path: '/guias' },
      ]}
      schemas={[schema]}
    >
      <section className="lp-section">
        <div className="wrap">
          <div className="lp-cards">
            {guias.map((g) => (
              <a key={g.slug} href={`/guias/${g.slug}`} className="lp-card lp-card-link">
                <p className="lp-card-tag">Guía</p>
                <h2 className="lp-card-h">{g.h1}</h2>
                <p>{g.description}</p>
                <span className="lp-more" aria-hidden="true">Leer la guía →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
