import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Loader from '../components/Loader';
import ScrollDirector from '../components/ScrollDirector';
import World from '../components/three/World';
import Hero3D from '../components/Hero3D';
import Services3D from '../components/Services3D';
import Projects from '../components/Projects';
import MethodSteps from '../components/MethodSteps';
import Calculator from '../components/Calculator';
import BookingCalendar from '../components/BookingCalendar';
import ContactStage from '../components/ContactStage';
import Faq from '../components/Faq';
import { method } from '../lib/content';
import { empresa } from '../lib/empresa';
import { whatsappHref } from '../components/WhatsAppButton';

// Portada. En ordenador, el lienzo 3D de <World /> está fijo detrás de todo: las secciones oscuras
// son transparentes y dejan ver la escena, y las claras (método, calculadora, preguntas) la tapan.
// En móvil y tableta no se carga nada de 3D (ver lib/lite.js y app/home.css).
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

            <Faq />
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
                  ¿Prefieres llamar o escribir por WhatsApp? <a href={`tel:${empresa.telefono}`}>{empresa.telefonoVisible}</a> ·{' '}
                  <a href={whatsappHref} target="_blank" rel="noopener">WhatsApp</a>
                  <br />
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
