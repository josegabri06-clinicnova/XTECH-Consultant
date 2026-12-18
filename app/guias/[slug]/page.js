import { notFound } from 'next/navigation';
import PageShell from '../../../components/PageShell';
import Prose, { plain } from '../../../components/Prose';
import { guias } from '../../../lib/guias';
import { servicePages } from '../../../lib/landing';
import { faqPage, SITE, ORG_ID, WEBSITE_ID, pageTitle } from '../../../lib/seo';

export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }) {
  const g = guias.find((x) => x.slug === params.slug);
  if (!g) return {};
  return {
    title: pageTitle(g.title),
    description: g.description,
    alternates: { canonical: `/guias/${g.slug}` },
    openGraph: {
      type: 'article',
      title: g.title,
      description: g.description,
      url: `/guias/${g.slug}`,
      publishedTime: g.published,
      modifiedTime: g.updated,
    },
  };
}

const fecha = (iso) => new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

export default function GuiaPage({ params }) {
  const g = guias.find((x) => x.slug === params.slug);
  if (!g) notFound();
  const url = `${SITE}/guias/${g.slug}`;
  const related = (g.services || []).map((s) => servicePages.find((x) => x.slug === s)).filter(Boolean);
  const others = guias.filter((x) => x.slug !== g.slug);

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#articulo`,
    headline: g.h1,
    description: g.description,
    abstract: g.answer,
    url,
    mainEntityOfPage: url,
    inLanguage: 'es-ES',
    datePublished: g.published,
    dateModified: g.updated,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
    image: `${SITE}/og-image.png`,
    articleSection: 'Guías',
    about: related.map((s) => ({ '@id': `${SITE}/servicios/${s.slug}#servicio` })),
    articleBody: [g.answer, ...g.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), s.after || ''])]
      .filter(Boolean)
      .map(plain)
      .join('\n'),
  };

  return (
    <PageShell
      eyebrow="Guía"
      title={g.h1}
      lede={g.lede}
      meta={`Por el equipo de XTech Consultant · Actualizada el ${fecha(g.updated)}`}
      crumbs={[
        { name: 'Inicio', path: '/' },
        { name: 'Guías', path: '/guias' },
        { name: g.h1, path: `/guias/${g.slug}` },
      ]}
      schemas={[article, faqPage(g.faq)]}
    >
      <section className="lp-section lp-section-prose">
        <div className="wrap">
          <aside className="lp-answer" aria-label="Respuesta corta">
            <p className="lp-answer-label">Respuesta corta</p>
            <p>{g.answer}</p>
          </aside>
          <Prose sections={g.sections} />
        </div>
      </section>

      <section className="lp-section lp-alt">
        <div className="wrap lp-faq">
          <h2>Preguntas frecuentes</h2>
          <div>
            {g.faq.map((f) => (
              <details key={f.q} className="lp-faq-item">
                <summary>
                  <h3>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="wrap lp-two">
          <div>
            <h2>Servicios relacionados</h2>
            <ul className="lp-links">
              {related.map((s) => (
                <li key={s.slug}>
                  <a href={`/servicios/${s.slug}`}>{s.h1}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Más guías</h2>
            <ul className="lp-links">
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={`/guias/${o.slug}`}>{o.h1}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
