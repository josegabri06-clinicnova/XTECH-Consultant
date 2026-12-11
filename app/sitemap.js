import { SITE } from '../lib/seo';
import { projects } from '../lib/content';
import { servicePages, sectorPages } from '../lib/landing';

// Cambia esta fecha cuando actualices el contenido de la web.
const UPDATED = new Date('2026-12-11');

export default function sitemap() {
  const page = (path, priority, changeFrequency = 'monthly') => ({ url: `${SITE}${path}`, lastModified: UPDATED, changeFrequency, priority });
  return [
    page('/', 1, 'weekly'),
    ...servicePages.map((s) => page(`/servicios/${s.slug}`, 0.9)),
    ...sectorPages.map((s) => page(`/sectores/${s.slug}`, 0.9)),
    ...projects.map((p) => page(`/proyectos/${p.slug}`, 0.8)),
  ];
}
