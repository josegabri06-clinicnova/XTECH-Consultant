import { SITE } from '../lib/seo';
import { projects } from '../lib/content';
import { servicePages, sectorPages } from '../lib/landing';
import { guias } from '../lib/guias';

// Fecha del último cambio de contenido de cada página (lastmod). Google solo se fía de esta
// fecha si es real: cuando cambies el texto de una página, pon aquí su ruta con la fecha del
// cambio. Las guías llevan su propia fecha (`updated` en lib/guias.js).
const BASE = '2026-12-16'; // gran revisión de textos y páginas nuevas
const UPDATED = {
  '/': '2026-12-27', // portada nueva: escenas 3D con los programas dentro
  '/sectores': '2026-12-18', // texto ampliado
  '/guias': '2026-12-28', // guías rehechas para leerlas de un vistazo
  '/empresa': '2026-12-18', // teléfono de la empresa
  '/proyectos/stayra-os': '2026-12-26',
  '/proyectos/clinicnova': '2026-12-26',
  '/proyectos/4stancias': '2026-12-26',
  '/proyectos/gastronova': '2026-12-26',
  '/sectores/restaurantes': '2026-12-26',
  '/servicios/software-a-medida': '2026-12-28', // tipos de aplicaciones, pymes y preguntas nuevas
};

export default function sitemap() {
  const page = (path, priority, changeFrequency = 'monthly') => ({
    url: `${SITE}${path}`,
    lastModified: new Date(UPDATED[path] || BASE),
    changeFrequency,
    priority,
  });
  return [
    page('/', 1, 'weekly'),
    page('/servicios', 0.9),
    page('/sectores', 0.8),
    page('/empresa', 0.8),
    page('/guias', 0.8, 'weekly'),
    ...guias.map((g) => ({ url: `${SITE}/guias/${g.slug}`, lastModified: new Date(g.updated), changeFrequency: 'monthly', priority: 0.8 })),
    ...servicePages.map((s) => page(`/servicios/${s.slug}`, 0.9)),
    ...sectorPages.map((s) => page(`/sectores/${s.slug}`, 0.9)),
    ...projects.map((p) => page(`/proyectos/${p.slug}`, 0.8)),
  ];
}
