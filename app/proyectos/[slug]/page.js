import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import { HotelScreen, HotelPaper, ClinicScreen, ClinicPaper } from '../../../components/scenes';
import { projects } from '../../../lib/content';
import { JsonLd, breadcrumb, SITE, ORG_ID, pageTitle } from '../../../lib/seo';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: pageTitle(`${p.name} · Caso de ${p.tag.toLowerCase()}`),
    description: p.subtitle,
    alternates: { canonical: `/proyectos/${p.slug}` },
    openGraph: { title: `${p.name} · XTech Consultant`, description: p.subtitle, url: `/proyectos/${p.slug}` },
  };
}

const scenes = {
  hotel: [HotelPaper, HotelScreen],
  clinica: [ClinicPaper, ClinicScreen],
};

export default function ProjectPage({ params }) {
  const index = projects.findIndex((x) => x.slug === params.slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const scene = scenes[p.scene];
  const [Paper, Screen] = scene || [];

  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <SiteHeader />
      <JsonLd
        data={breadcrumb([
          { name: 'Inicio', path: '/' },
          { name: p.name, path: `/proyectos/${p.slug}` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': p.kind === 'Producto propio' ? 'SoftwareApplication' : 'CreativeWork',
          name: p.name,
          description: p.subtitle,
          url: `${SITE}/proyectos/${p.slug}`,
          inLanguage: 'es-ES',
          author: { '@id': ORG_ID },
          ...(p.kind === 'Producto propio'
            ? { applicationCategory: 'BusinessApplication', operatingSystem: 'Web', featureList: p.modules.map((m) => m.title) }
            : { about: p.tag, keywords: p.stack.join(', ') }),
        }}
      />
      <main id="contenido" className="pd">
        <section className="pd-hero">
          <div className={`wrap pd-hero-grid${scene ? '' : ' is-text-only'}`}>
            <div className="pd-hero-copy">
              <a href="/#proyectos" className="pd-back">Todos los proyectos</a>
              <p className="pd-tag">
                {p.tag}. {p.kind}.
              </p>
              <h1 className="pd-name">{p.name}</h1>
              <p className="pd-subtitle">{p.subtitle}</p>
              {p.status && <p className="pd-status">{p.status}</p>}
              <div className="pd-actions">
                {p.link && (
                  <a href={p.link.href} className="btn btn-light" target="_blank" rel="noopener">
                    {p.link.label}
                  </a>
                )}
                <a href="/#contacto" className={p.link ? 'text-link text-link-light' : 'btn btn-light'}>
                  Hablemos de tu proyecto
                </a>
              </div>
            </div>
            {scene && (
              <div className="pd-hero-scene scene" aria-hidden="true">
                <div className="scene-paper">
                  <Paper />
                </div>
                <div className="scene-screen">
                  <Screen />
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="pd-ps">
          <div className="wrap pd-ps-grid">
            <div>
              <p className="pd-label">El problema</p>
              <h2>{p.problem.title}</h2>
              <p>{p.problem.text}</p>
            </div>
            <div>
              <p className="pd-label">La solución</p>
              <h2>{p.solution.title}</h2>
              <p>{p.solution.text}</p>
            </div>
          </div>
        </section>

        <section className="pd-modules" aria-labelledby="pd-modules-t">
          <div className="wrap">
            <h2 id="pd-modules-t">Qué incluye</h2>
            <ul className="pd-module-list">
              {p.modules.map((m) => (
                <li key={m.title}>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pd-flow" aria-labelledby="pd-flow-t">
          <div className="wrap">
            <h2 id="pd-flow-t">Cómo funciona</h2>
            <ol className="project-flow">
              {p.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="project-flow-n" aria-hidden="true">{i + 1}</span>
                  <p className="project-flow-title">{s.title}</p>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <ul className="project-stack" aria-label="Tecnología e integraciones">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pd-end">
          <div className="wrap pd-end-grid">
            <div>
              <h2>¿Tienes un proceso parecido?</h2>
              <p>En una videollamada gratuita de una hora vemos cómo trabajáis y te decimos por dónde empezaríamos.</p>
              <a href="/#contacto" className="btn btn-light">Reservar diagnóstico</a>
            </div>
            <a href={`/proyectos/${next.slug}`} className="pd-next">
              <span className="pd-next-label">Siguiente proyecto</span>
              <span className="pd-next-name">{next.name}</span>
              <span className="pd-next-tag">{next.tag}</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
