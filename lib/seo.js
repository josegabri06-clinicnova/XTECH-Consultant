// Datos para SEO local y para buscadores con IA (GEO).
// Todo lo que se dice aquí tiene que ser verdad: nada de cifras, clientes ni reseñas inventadas.

import { empresa } from './empresa';
import { services, projects } from './content';

// Dominio principal (el que no redirige). Se puede cambiar con NEXT_PUBLIC_SITE_URL en Vercel.
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || empresa.web).replace(/\/$/, '');
export const ORG_ID = `${SITE}/#organizacion`;
export const WEBSITE_ID = `${SITE}/#web`;

// Frase que define la empresa. Los buscadores con IA citan frases así, tal cual.
export const DEFINICION =
  'XTech Consultant es una consultora tecnológica de Murcia (España) que desarrolla software a medida, automatiza procesos con IA y conecta las herramientas de pymes, clínicas, restaurantes y hoteles. Trabaja en remoto en toda España y con clientes de otros países.';

export const DESCRIPCION =
  'Consultora tecnológica en Murcia: software a medida, automatización con IA e integraciones para pymes, clínicas, restaurantes y hoteles de toda España.';

// Coordenadas aproximadas de Plaza Circular (Murcia).
export const GEO = { lat: 37.9932, lng: -1.1303, region: 'ES-MU', place: 'Murcia' };

export const HORARIO = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
];

// Grafo principal: organización (negocio local) + web. Va en todas las páginas.
export function orgGraph({ serviceSlugs } = {}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ProfessionalService', 'Organization'],
        '@id': ORG_ID,
        name: empresa.marca,
        alternateName: ['XTech', 'XTech Consultant Murcia'],
        url: `${SITE}/`,
        logo: { '@type': 'ImageObject', url: `${SITE}/brand/xtech-symbol.png` },
        image: `${SITE}/og-image.png`,
        email: empresa.email,
        description: DEFINICION,
        slogan: 'Tecnología a medida de tu negocio.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Plaza Circular',
          addressLocality: 'Murcia',
          addressRegion: 'Región de Murcia',
          postalCode: '30008',
          addressCountry: 'ES',
        },
        geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng },
        openingHoursSpecification: HORARIO,
        areaServed: [
          { '@type': 'City', name: 'Murcia' },
          { '@type': 'AdministrativeArea', name: 'Región de Murcia' },
          { '@type': 'Country', name: 'España' },
        ],
        knowsAbout: [
          'Software a medida',
          'Automatización de procesos',
          'Inteligencia artificial aplicada a empresas',
          'Integraciones y APIs',
          'CRM',
          'Power BI',
          'Software para clínicas',
          'Software para restaurantes',
          'Software de gestión hotelera (PMS)',
          'Bots de WhatsApp',
          'Next.js',
          'Supabase',
        ],
        sameAs: [empresa.instagram],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios de XTech Consultant',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              description: `${s.lead} ${s.text}`,
              url: serviceSlugs ? `${SITE}/servicios/${serviceSlugs[s.title]}` : undefined,
            },
          })),
        },
        makesOffer: projects
          .filter((p) => p.kind === 'Producto propio')
          .map((p) => p.name)
          .concat('GastroNova')
          .map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'SoftwareApplication', name, applicationCategory: 'BusinessApplication' } })),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE}/`,
        name: empresa.marca,
        inLanguage: 'es-ES',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.filter((it) => !it.path.includes('#')).map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.path}`,
    })),
  };
}

export function faqPage(list) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
