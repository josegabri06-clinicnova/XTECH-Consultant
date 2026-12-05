import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Loader from '../components/Loader';
import ScrollDirector from '../components/ScrollDirector';
import World from '../components/three/World';
import Hero3D from '../components/Hero3D';
import Story3D from '../components/Story3D';
import Services3D from '../components/Services3D';
import Projects from '../components/Projects';
import MethodSteps from '../components/MethodSteps';
import Calculator from '../components/Calculator';
import BookingCalendar from '../components/BookingCalendar';
import ContactStage from '../components/ContactStage';
import { method, faq } from '../lib/content';
import { empresa } from '../lib/empresa';

// Home en 3D. El lienzo de <World /> está fijo detrás de todo; las secciones oscuras son
// transparentes y dejan ver la escena, y las claras (método, calculadora, preguntas) la tapan.
export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Loader />
      <ScrollDirector />
      <div className="world-bg" aria-hidden="true" />
      <World />

      <div className="page page-3d">
        <SiteHeader />

        <main id="contenido">
          <Hero3D />
          <Story3D />
          <Services3D />
          <Projects />

          <div className="light-zone" data-opaque>
            <section id="metodo" className="method" aria-labelledby="metodo-titulo">
              <div className="wrap">
                <h2 id="metodo-titulo">Qué ocurre después de la primera llamada.</h2>
                <MethodSteps steps={method} />
              </div>
            </section>

            <Calculator />

            <section id="faq" className="faq" aria-labelledby="faq-titulo">
              <div className="wrap faq-grid">
                <h2 id="faq-titulo">Costes, plazos y otras dudas.</h2>
                <div className="faq-list">
                  {faq.map((f) => (
                    <details key={f.q} className="faq-item">
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <section id="contacto" className="contact contact-3d" aria-labelledby="contacto-titulo">
            <div className="wrap contact-grid">
              <div className="contact-copy">
                <ContactStage />
                <h2 id="contacto-titulo">Cuéntanos dónde se atasca tu equipo.</h2>
                <p>
                  En la primera llamada revisamos tu proceso y te proponemos por dónde empezar. Una hora por videollamada,
                  gratis y sin compromiso.
                </p>
                <p className="contact-alt">
                  ¿Prefieres escribir? <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
                </p>
              </div>
              <BookingCalendar />
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
