import PageShell from '../../components/PageShell';
import Prose from '../../components/Prose';
import { guias } from '../../lib/guias';

// Texto de la página índice: orden de lectura recomendado y cómo están hechas las guías.
const sections = [
  {
    h: 'Por dónde empezar',
    ordered: true,
    p: ['Cada guía se puede leer por separado, pero si estás pensando en encargar un software o una automatización, este es el orden que recomendamos:'],
    list: [
      '[Software a medida o programa estándar: cómo decidir](/guias/software-a-medida-o-estandar). Antes de pedir presupuestos, conviene saber si lo que necesitas ya existe como programa estándar.',
      '[¿Cuánto cuesta un software a medida?](/guias/cuanto-cuesta-software-a-medida). Qué hace que un proyecto cueste más o menos y cómo repartir la inversión por fases.',
      '[Cómo elegir una empresa de desarrollo de software](/guias/como-elegir-empresa-desarrollo-software). Las preguntas que hay que hacer a cualquier proveedor, también a nosotros: propiedad del código, presupuesto, demos y soporte.',
      '[Qué automatizar primero en una pyme](/guias/que-automatizar-primero-pyme). Si todavía no tienes claro el proyecto, cómo detectar las tareas repetitivas que más tiempo os quitan.',
    ],
  },
  {
    h: 'Cómo hacemos estas guías',
    p: [
      'Salen de las preguntas que nos hacen las empresas antes de contratar: cuánto cuesta, cuánto tarda, qué pasa con el código y con los datos, y qué alternativas hay. Damos consejos generales y, cuando hablamos de XTech Consultant, solo datos que podemos demostrar, como que los proyectos arrancan desde 2.000 € con presupuesto cerrado o que enseñamos avances en demos cada dos semanas.',
      'No usamos estadísticas sin fuente ni casos inventados. Cada guía indica la fecha de su última revisión y la actualizamos cuando cambia algo.',
    ],
  },
  {
    h: 'Si ya sabes lo que necesitas',
    list: [
      '[Desarrollo de software a medida](/servicios/software-a-medida)',
      '[Automatización de procesos e inteligencia artificial](/servicios/automatizacion-ia)',
      '[CRM e integraciones entre programas](/servicios/crm-integraciones)',
      '[Software para clínicas, restaurantes y hoteles](/sectores)',
    ],
    after: 'O reserva una videollamada de diagnóstico gratuita y te decimos por dónde empezaríamos en tu caso.',
  },
];
import { SITE, ORG_ID, pageTitle } from '../../lib/seo';

export const metadata = {
  title: pageTitle('Guías sobre software a medida y automatización para empresas'),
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

      <section className="lp-section lp-section-prose">
        <div className="wrap">
          <Prose sections={sections} />
        </div>
      </section>
    </PageShell>
  );
}
