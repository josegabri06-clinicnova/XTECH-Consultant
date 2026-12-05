import './globals.css';
import './world.css';
import { Outfit, Lora, Nothing_You_Could_Do } from 'next/font/google';
import CookieConsent from '../components/CookieConsent';
import { empresa } from '../lib/empresa';

const display = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const body = Lora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const hand = Nothing_You_Could_Do({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-hand',
});

const description =
  'Estudio de software a medida en Murcia. Diseñamos, programamos y mantenemos sistemas para clínicas, restaurantes, hoteles y empresas con procesos que hoy se hacen a mano.';

export const metadata = {
  metadataBase: new URL(empresa.web),
  title: 'XTech Consultant · Software a medida y automatización para negocios',
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'XTech Consultant · Software a medida y automatización',
    description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'XTech Consultant' }],
    siteName: 'XTech Consultant',
    locale: 'es_ES',
  },
  twitter: { card: 'summary_large_image', title: 'XTech Consultant', description, images: ['/og-image.png'] },
  icons: { icon: '/favicon.svg', apple: '/brand/xtech-symbol.png' },
};

export const viewport = { themeColor: '#121B2A' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: empresa.marca,
  url: empresa.web,
  logo: `${empresa.web}/brand/xtech-consultant.png`,
  email: empresa.email,
  description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plaza Circular',
    addressLocality: 'Murcia',
    postalCode: '30008',
    addressCountry: 'ES',
  },
  areaServed: [
    { '@type': 'Country', name: 'España' },
    { '@type': 'Country', name: 'México' },
  ],
  sameAs: [empresa.instagram],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
