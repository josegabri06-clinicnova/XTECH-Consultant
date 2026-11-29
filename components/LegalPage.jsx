import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="legal">
        <article className="wrap legal-body">
          <h1>{title}</h1>
          <p className="legal-updated">Última actualización: {updated}</p>
          {children}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
