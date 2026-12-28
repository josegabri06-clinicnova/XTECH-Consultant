import PageShell from '../../components/PageShell';
import Prose from '../../components/Prose';
import { sectorPages } from '../../lib/landing';
import { SITE, ORG_ID, pageTitle } from '../../lib/seo';

// Texto de la página índice. Solo hechos comprobables: nada de cifras ni clientes inventados.
const sections = [
  {
    h: 'Qué tienen en común clínicas, restaurantes y hoteles',
    p: [
      'Los tres viven de una agenda: citas de pacientes, mesas por turno o noches de habitación. Y en los tres el trabajo que más tiempo se come es el mismo: confirmar, recordar, recolocar y pasar datos a mano de un sitio a otro, casi siempre por teléfono o por WhatsApp.',
      'Por eso nuestro software de sector parte de la misma idea: que el cliente pueda reservar, confirmar o cambiar sin llamar, que la agenda se actualice sola y que el equipo vea en una pantalla lo que antes estaba repartido entre libretas, hojas de cálculo y mensajes.',
    ],
  },
  {
    h: 'Qué resuelve cada producto',
    list: [
      '[ClinicNova](/sectores/clinicas), para clínicas con agenda por citas: agenda por profesional, citas y recordatorios por WhatsApp y cobros con tarjeta.',
      '[GastroNova](/sectores/restaurantes), para restaurantes: reservas en el WhatsApp del propio restaurante, confirmación de llegadas, sala por zonas y terrazas, turnos y alérgenos, con tarifa fija y sin comisiones por comensal.',
      '[Stayra OS](/sectores/hoteles), para hoteles: reservas de Booking, Expedia, Airbnb, Vrbo y venta directa en un solo calendario, recepción, limpieza, caja, nóminas y un asistente de IA. Funciona a diario en un hotel en México.',
    ],
  },
  {
    h: 'Software de sector o software a medida',
    p: [
      'Si tu negocio encaja en uno de estos sectores, empezar con nuestro producto es más rápido y más barato que construir desde cero: la base ya existe y la ajustamos a tus horarios, servicios y forma de trabajar.',
      'Si tu forma de trabajar es muy particular o necesitas conectar programas que ya usas, lo que te conviene es un [software a medida](/servicios/software-a-medida). En la guía [software a medida o programa estándar](/guias/software-a-medida-o-estandar) explicamos cómo decidir.',
    ],
  },
  {
    h: 'Cómo se pone en marcha',
    list: [
      'Una videollamada de diagnóstico de una hora, gratis y sin compromiso, para entender cómo trabajáis hoy.',
      'Una propuesta con alcance, calendario y presupuesto cerrado por escrito.',
      'Instalación y adaptación a tu negocio, con demos cada dos semanas si hay que desarrollar algo nuevo.',
      'Formación del equipo y soporte después de la puesta en marcha.',
    ],
    after: 'Trabajamos en remoto para negocios de toda España. Si quieres ver un ejemplo de proyecto hecho para un cliente fuera de estos sectores, mira [4 Stancias](/proyectos/4stancias), alquiler flexible de media estancia.',
  },
];

export const metadata = {
  title: pageTitle('Software por sectores: clínicas, restaurantes y hoteles'),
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

      <section className="lp-section lp-section-prose">
        <div className="wrap">
          <Prose sections={sections} fold />
        </div>
      </section>
    </PageShell>
  );
}
