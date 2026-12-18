// Textos para buscadores con IA (estándar llms.txt): qué es XTech, qué hace y dónde está
// cada cosa, en Markdown sencillo. Se generan desde el mismo contenido de la web.
import { empresa } from './empresa';
import { DEFINICION, SITE } from './seo';
import { services, projects, faq, method } from './content';
import { servicePages, sectorPages } from './landing';
import { guias } from './guias';
import { plain } from '../components/Prose';


// Secciones de texto largo en Markdown, sin la sintaxis de enlaces internos.
const md = (sections = []) =>
  sections
    .map((s) => `#### ${s.h}\n${[...(s.p || []), ...(s.list || []).map((l) => `- ${l}`), s.after || ''].filter(Boolean).map(plain).join('\n')}`)
    .join('\n\n');

export function llmsShort() {
  return `# ${empresa.marca}

> ${DEFINICION}

- Fundadores: ${empresa.fundadores.map((f) => f.nombre).join(' y ')} (cofundadores). Equipo pequeño: los fundadores llevan cada proyecto.
- Ámbito: toda España, 100 % en remoto (sin oficina abierta al público). También clientes de otros países.
- Contacto: ${empresa.telefono} · ${empresa.email} · Primera videollamada de diagnóstico gratuita (1 hora): ${SITE}/#contacto
- Proyectos desde 2.000 €, con presupuesto cerrado. Automatizaciones funcionando en 2 a 4 semanas.

## Servicios
${servicePages.map((s) => `- [${s.service}](${SITE}/servicios/${s.slug}): ${s.description}`).join('\n')}

## Software por sector
${sectorPages.map((s) => `- [${s.h1} (${s.product})](${SITE}/sectores/${s.slug}): ${s.description}`).join('\n')}

## Guías
${guias.map((g) => `- [${g.h1}](${SITE}/guias/${g.slug}): ${g.answer}`).join('\n')}

## Proyectos
${projects.map((p) => `- [${p.name}](${SITE}/proyectos/${p.slug}): ${p.subtitle}${p.status ? ` Estado: ${p.status}` : ''}`).join('\n')}

## Más información
- [Sobre XTech Consultant](${SITE}/empresa): quiénes somos, fundadores y datos clave
- [Versión completa para IA](${SITE}/llms-full.txt)
- [Instagram](${empresa.instagram})
`;
}

export function llmsFull() {
  return `${llmsShort()}
---

## Qué hace XTech en cada servicio
${servicePages
  .map(
    (s) => `### ${s.h1}
${s.lede}

${s.includes.map((i) => `- **${i.t}.** ${i.d}`).join('\n')}

${md(s.sections)}

${s.faq.map((f) => `**${f.q}** ${f.a}`).join('\n\n')}
`
  )
  .join('\n')}
## Software por sector
${sectorPages
  .map((s) => {
    const p = projects.find((x) => x.id === s.project);
    const mods = s.modules || (p ? p.modules.map((m) => ({ t: m.title, d: m.text })) : []);
    return `### ${s.h1}: ${s.product}
${s.lede}

${mods.map((m) => `- **${m.t}.** ${m.d}`).join('\n')}

${md(s.sections)}

${s.faq.map((f) => `**${f.q}** ${f.a}`).join('\n\n')}
`;
  })
  .join('\n')}
## Proyectos en detalle
${projects
  .map(
    (p) => `### ${p.name} (${p.tag}, ${p.kind})
${p.subtitle}

- Problema: ${p.problem.title} ${p.problem.text}
- Solución: ${p.solution.title} ${p.solution.text}
- Tecnología: ${p.stack.join(', ')}
`
  )
  .join('\n')}
## Guías completas
${guias
  .map(
    (g) => `### ${g.h1}
${g.answer}

${md(g.sections)}
`
  )
  .join('\n')}
## Cómo trabaja XTech
${method.map((m, i) => `${i + 1}. **${m.title}** (${m.when}). ${m.text}`).join('\n')}

## Preguntas frecuentes
${faq.map((f) => `**${f.q}** ${f.a}`).join('\n\n')}
`;
}
