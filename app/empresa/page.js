import PageShell from '../../components/PageShell';
import Prose from '../../components/Prose';
import { empresa } from '../../lib/empresa';
import { servicePages, sectorPages } from '../../lib/landing';
import { DEFINICION, SITE, ORG_ID, pageTitle } from '../../lib/seo';

export const metadata = {
  title: pageTitle('Sobre XTech Consultant: quiénes somos y cómo trabajamos'),
  description:
    'XTech Consultant es una consultora tecnológica española de software a medida, fundada por José Gabriel Carrillo Martínez y Florentino García Martínez. Trabaja en remoto para toda España.',
  alternates: { canonical: '/empresa' },
};

// Datos clave en formato pregunta-respuesta corta: es lo que más citan los buscadores con IA.
const datos = [
  ['Qué es', 'Una consultora tecnológica española que desarrolla software a medida, automatiza procesos con IA y conecta los programas de las empresas.'],
  ['Fundadores', empresa.fundadores.map((f) => f.nombre).join(' y ') + ', cofundadores con el mismo cargo.'],
  ['Dónde trabaja', '100 % en remoto, para empresas de toda España y de otros países. Sin oficina abierta al público.'],
  ['Servicios', servicePages.map((s) => s.service).join(', ') + '.'],
  ['Software propio', sectorPages.map((s) => `${s.product} (${s.h1.replace('Software ', '').replace('de gestión ', '')})`).join(', ') + '.'],
  ['Precio', 'Proyectos desde 2.000 €, con presupuesto cerrado por escrito.'],
  ['Plazos', 'Automatizaciones funcionando en dos a cuatro semanas; proyectos grandes por fases con demos cada dos semanas.'],
  ['Tecnología', 'Next.js, React, PostgreSQL (Supabase), Vercel, Stripe, WhatsApp Cloud API y OpenAI.'],
  ['Contacto', `${empresa.telefonoVisible} · ${empresa.email} · Primera videollamada de diagnóstico gratuita (1 hora).`],
];

const sections = [
  {
    h: 'Quiénes somos',
    p: [
      `${empresa.marca} la fundan ${empresa.fundadores[0].nombre} y ${empresa.fundadores[1].nombre}. Somos un equipo pequeño a propósito: los dos fundadores llevan cada proyecto de principio a fin, así que hablas siempre con las personas que diseñan y programan tu software, sin intermediarios ni comerciales.`,
      'Nos dedicamos a una cosa: que la tecnología de una empresa trabaje para ella. A veces eso significa desarrollar un software a medida desde cero; otras, conectar los programas que ya usa o automatizar las tareas que hoy se hacen a mano.',
    ],
  },
  {
    h: 'Cómo trabajamos',
    list: [
      'Empezamos con una videollamada gratuita de una hora para entender el proceso y decirte con sinceridad si te conviene un desarrollo o no.',
      'Presupuesto cerrado y por escrito, con el alcance detallado.',
      'Demos cada dos semanas para que veas el software funcionando y puedas corregir el rumbo a tiempo.',
      'Tecnologías estándar y documentadas, para que tu software no dependa de nosotros.',
      'Soporte incluido tras la entrega y planes de mantenimiento mensual.',
    ],
  },
  {
    h: 'Lo que hemos construido',
    p: [
      'Preferimos enseñar proyectos reales a prometer resultados. [Stayra OS](/proyectos/stayra-os) es el sistema de gestión hotelera que funciona a diario en un hotel en México. [ClinicNova](/proyectos/clinicnova) es nuestro software para clínicas con citas por WhatsApp. [GastroNova](/sectores/restaurantes) gestiona reservas y sala en restaurantes. Y para [4 Stancias](/proyectos/4stancias), una empresa de alquiler flexible de Murcia, hicimos la web y su panel de administración.',
    ],
  },
  {
    h: 'Qué no hacemos',
    list: [
      'No publicamos testimonios ni cifras de resultados que no podamos demostrar.',
      'No te obligamos a cambiar los programas que ya funcionan.',
      'No cobramos por horas sin límite: trabajamos con presupuesto cerrado.',
    ],
  },
];

export default function EmpresaPage() {
  const about = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `Sobre ${empresa.marca}`,
    url: `${SITE}/empresa`,
    inLanguage: 'es-ES',
    description: DEFINICION,
    about: { '@id': ORG_ID },
    mainEntity: { '@id': ORG_ID },
  };

  return (
    <PageShell
      eyebrow="Empresa"
      title="Sobre XTech Consultant"
      lede={DEFINICION}
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Empresa', path: '/empresa' },
      ]}
      schemas={[about]}
    >
      <section className="lp-section">
        <div className="wrap">
          <h2>Datos clave</h2>
          <dl className="lp-facts">
            {datos.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="lp-section lp-alt">
        <div className="wrap">
          <h2>Fundadores</h2>
          <div className="lp-cards">
            {empresa.fundadores.map((f) => (
              <div key={f.id} id={f.id} className="lp-card">
                <p className="lp-card-tag">{f.cargo}</p>
                <h3>{f.nombre}</h3>
                <p>Cofundador de {empresa.marca}. Diseña y desarrolla los proyectos de la empresa junto a su socio.</p>
              </div>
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
