import './globals.css';
export const metadata = {
  icons: { icon: "/brand/xtech-symbol.png" },
  title: 'Consultoría Tecnológica & Automatización IA para PYMEs | XTech Consultant',
  description: '¿Quieres optimizar tu empresa? XTech diseña y desarrolla automatizaciones de procesos con IA, desarrollo de software a medida y dashboards de Big Data. Diagnóstico gratis.',
  keywords: 'consultoría tecnológica, automatización de procesos, consultor de software, desarrollo web, integración de sistemas, automatización IA PYMEs, Big Data business intelligence, desarrollo apps a medida, transformación digital, software a medida España, automatización empresas, desarrollo SaaS, inteligencia artificial negocios',
  authors: [{ name: 'XTech Consultant' }],
  robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  alternates: {
    canonical: 'https://www.xtechconsultant.com/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.xtechconsultant.com/',
    title: 'XTech Consultant — Automatización IA & Consultoría Tecnológica para PYMEs',
    description: 'Tu competencia ya automatizó. Socios tecnológicos expertos en automatización de procesos con IA, desarrollo de software a medida y dashboards de negocio. Diagnóstico gratis.',
    images: [
      {
        url: 'https://www.xtechconsultant.com/brand/xtech-consultant.png',
        width: 1254,
        height: 1254,
        alt: 'XTech Consultant — Consultoría Tecnológica & Automatización IA para PYMEs',
      },
    ],
    siteName: 'XTech Consultant',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XTech Consultant — Automatización IA & Consultoría Tecnológica',
    description: 'Tu competencia ya automatizó. ¿Y tú? Diagnóstico gratuito de 1 hora para PYMEs. ROI en 60-90 días.',
    images: ['https://www.xtechconsultant.com/brand/xtech-consultant.png'],
  },
  other: {
    'geo.region': 'ES-MU',
    'geo.placename': 'Murcia',
    'geo.position': '37.9922;-1.1307',
    ICBM: '37.9922, -1.1307',
    coverage: 'Worldwide',
    target: 'all',
  },
};

export default function RootLayout({ children }) {
  // LD+JSON Structured Data objects
  const jsonLdOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'XTech Consultant',
    'url': 'https://www.xtechconsultant.com',
    'logo': 'https://www.xtechconsultant.com/brand/xtech-consultant.png',
    'description': 'Socios tecnológicos estratégicos para PYMEs. Automatización con IA, Big Data, desarrollo de apps a medida, CRM y Cloud. Servicio remoto global desde España.',
    'email': 'xtechconsultantit@gmail.com',
    'foundingDate': '2025',
    'numberOfEmployees': {
      '@type': 'QuantitativeValue',
      'minValue': 2,
      'maxValue': 10
    },
    'areaServed': [
      { '@type': 'Country', 'name': 'España' },
      { '@type': 'Country', 'name': 'México' },
      { '@type': 'Country', 'name': 'Colombia' },
      { '@type': 'Country', 'name': 'Argentina' },
      { '@type': 'Country', 'name': 'Chile' },
      { '@type': 'Country', 'name': 'Perú' },
      { '@type': 'Country', 'name': 'Estados Unidos' }
    ],
    'knowsAbout': [
      'Automatización con Inteligencia Artificial',
      'Big Data y Business Intelligence',
      'Desarrollo de aplicaciones web y móvil',
      'CRM y de gestión interna',
      'Consultoría y auditoría tecnológica',
      'Sistemas de integración',
      'Modelos de Inteligencia Artificial',
      'Bases de datos seguras',
      'Desarrollo de software a medida',
      'Automatización de procesos',
      'Integración de sistemas',
      'Soluciones de Inteligencia Artificial',
      'Sincronización automática de software',
      'Automatización de facturas'
    ],
    'sameAs': [
      'https://www.linkedin.com/company/xtechconsultant'
    ]
  };

  const jsonLdLocal = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://www.xtechconsultant.com/#localbusiness',
    'name': 'XTech Consultant',
    'image': 'https://www.xtechconsultant.com/brand/xtech-consultant.png',
    'url': 'https://www.xtechconsultant.com',
    'email': 'xtechconsultantit@gmail.com',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Plaza Circular',
      'addressLocality': 'Murcia',
      'addressRegion': 'Región de Murcia',
      'postalCode': '30008',
      'addressCountry': 'ES'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 37.9922,
      'longitude': -1.1307
    },
    'priceRange': '€€',
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      'opens': '09:00',
      'closes': '18:00'
    },
    'areaServed': [
      { '@type': 'City', 'name': 'Murcia' },
      { '@type': 'Country', 'name': 'España' },
      { '@type': 'Country', 'name': 'México' },
      { '@type': 'Country', 'name': 'Colombia' },
      { '@type': 'Country', 'name': 'Argentina' },
      { '@type': 'Country', 'name': 'Chile' }
    ]
  };

  return (
    <html lang="es">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocal) }}
        />

      </head>
      <body>
        <div className="ambient-glow" aria-hidden="true"></div>
        <div className="noise-overlay" aria-hidden="true"></div>
        {children}
      </body>
    </html>
  );
}
