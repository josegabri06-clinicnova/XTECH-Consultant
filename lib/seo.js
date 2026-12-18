// Datos para SEO y para buscadores con IA (GEO). Empresa en remoto para toda España.
// Todo lo que se dice aquí tiene que ser verdad: nada de cifras, clientes ni reseñas inventadas.

import { empresa } from './empresa';
import { services, projects } from './content';

// Dominio principal (el que no redirige). Se puede cambiar con NEXT_PUBLIC_SITE_URL en Vercel.
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || empresa.web).replace(/\/$/, '');
export const ORG_ID = `${SITE}/#organizacion`;

// Título de cada página. La plantilla de app/layout.js le añade « · XTech Consultant», pero
// solo si el total cabe en 60 caracteres (lo que Google suele enseñar) y el título no lleva
// ya la marca; si no, se publica solo, para que la marca no salga cortada o repetida.
const BRAND_SUFFIX = ' · XTech Consultant';
export function pageTitle(t) {
  return t.length + BRAND_SUFFIX.length <= 60 && !t.includes('XTech') ? t : { absolute: t };
}
export const WEBSITE_ID = `${SITE}/#web`;

// Frase que define la empresa. Los buscadores con IA citan frases así, tal cual.
export const DEFINICION =
  'XTech Consultant es una consultora tecnológica española que desarrolla software a medida, automatiza procesos con IA y conecta las herramientas de pymes, clínicas, restaurantes y hoteles. Trabaja 100 % en remoto para empresas de toda España y de otros países.';

export const DESCRIPCION =
  'Consultora tecnológica en remoto para toda España: software a medida, automatización con IA e integraciones para pymes, clínicas, restaurantes y hoteles.';

// Grafo principal: organización (negocio local) + web. Va en todas las páginas.
export function orgGraph({ serviceSlugs } = {}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: empresa.marca,
        alternateName: 'XTech',
        url: `${SITE}/`,
        logo: { '@type': 'ImageObject', url: `${SITE}/brand/xtech-symbol.png` },
        image: `${SITE}/og-image.png`,
        email: empresa.email,
        telephone: empresa.telefono,
        description: DEFINICION,
        slogan: 'Tecnología a medida de tu negocio.',
        areaServed: { '@type': 'Country', name: 'España' },
        // Empresa sin oficina abierta al público: se trabaja en remoto.
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: empresa.email,
          telephone: empresa.telefono,
          areaServed: 'ES',
          availableLanguage: ['es', 'en'],
        },
        knowsAbout: [
          'Desarrollo de software a medida',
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
        founder: empresa.fundadores.map((f) => ({ '@id': `${SITE}/empresa#${f.id}` })),
        numberOfEmployees: { '@type': 'QuantitativeValue', value: empresa.fundadores.length },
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
      ...empresa.fundadores.map((f) => ({
        '@type': 'Person',
        '@id': `${SITE}/empresa#${f.id}`,
        name: f.nombre,
        jobTitle: `${f.cargo} de ${empresa.marca}`,
        worksFor: { '@id': ORG_ID },
        url: `${SITE}/empresa`,
      })),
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
