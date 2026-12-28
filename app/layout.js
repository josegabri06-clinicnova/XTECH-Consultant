import './globals.css';
import './world.css';
import './landing.css';
import './capturas.css';
import './portada.css';
import './guias.css';
import { Outfit, Lora, Nothing_You_Could_Do } from 'next/font/google';
import CookieConsent from '../components/CookieConsent';
import WhatsAppButton from '../components/WhatsAppButton';
import { empresa } from '../lib/empresa';
import { DESCRIPCION, SITE, orgGraph } from '../lib/seo';
import { serviceSlugByTitle } from '../lib/landing';
import { MODE_SCRIPT } from '../lib/lite';

const display = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--f-display',
});

const body = Lora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--f-body',
});

const hand = Nothing_You_Could_Do({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--f-hand',
  preload: false, // solo se usa en alguna página interior
});

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'XTech Consultant · Software a medida y automatización con IA para empresas',
    template: '%s · XTech Consultant',
  },
  description: DESCRIPCION,
  applicationName: 'XTech Consultant',
  keywords: [
    'software a medida',
    'consultora tecnológica',
    'desarrollo de software España',
    'automatización de procesos',
    'inteligencia artificial para empresas',
    'desarrollo de software',
    'software para clínicas',
    'software para restaurantes',
    'software de gestión hotelera',
    'Power BI',
    'integraciones CRM',
  ],
  authors: [{ name: 'XTech Consultant', url: empresa.web }],
  creator: 'XTech Consultant',
  publisher: 'XTech Consultant',
  category: 'technology',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'XTech Consultant · Software a medida y automatización con IA',
    description: DESCRIPCION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'XTech Consultant, consultora tecnológica' }],
    siteName: 'XTech Consultant',
    locale: 'es_ES',
  },
  twitter: { card: 'summary_large_image', title: 'XTech Consultant', description: DESCRIPCION, images: ['/og-image.png'] },
  icons: { icon: '/favicon.svg', apple: '/brand/xtech-symbol.png' },
  formatDetection: { telephone: false },
  other: {
    // Verificación de Google Search Console / Bing: pon aquí los códigos cuando los tengas.
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { 'google-site-verification': process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {}),
  },
};

export const viewport = { themeColor: '#121B2A' };

const jsonLd = orgGraph({ serviceSlugs: serviceSlugByTitle });

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Resumen para modelos de lenguaje" />
        {children}
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
