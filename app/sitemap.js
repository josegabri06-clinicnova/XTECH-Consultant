import { SITE } from '../lib/seo';
import { projects } from '../lib/content';
import { servicePages, sectorPages } from '../lib/landing';
import { guias } from '../lib/guias';

// Cambia esta fecha cuando actualices el contenido de la web.
const UPDATED = new Date('2026-12-16');

export default function sitemap() {
  const page = (path, priority, changeFrequency = 'monthly') => ({ url: `${SITE}${path}`, lastModified: UPDATED, changeFrequency, priority });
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
