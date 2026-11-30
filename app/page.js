import Intro from '../components/Intro';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import HeroChaos from '../components/HeroChaos';
import ScrollStory from '../components/ScrollStory';
import Projects from '../components/Projects';
import MethodSteps from '../components/MethodSteps';
import Calculator from '../components/Calculator';
import BookingCalendar from '../components/BookingCalendar';
import { services, method, faq } from '../lib/content';
import { empresa } from '../lib/empresa';

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Intro />

      <div className="page">
        <SiteHeader />

        <main id="contenido">
          <HeroChaos />

          <ScrollStory />

          <section id="servicios" className="services" aria-labelledby="servicios-titulo">
            <div className="wrap">
              <div className="services-head">
                <h2 id="servicios-titulo">Qué hacemos por tu empresa.</h2>
                <p className="section-intro">
                  Somos una consultora tecnológica de Murcia. Trabajamos en remoto con pymes de España y otros países, desde
                  el diagnóstico hasta el soporte después del lanzamiento.
                </p>
              </div>
              <div className="service-list">
                {services.map((s) => (
                  <article key={s.title} className="service">
                    <h3>{s.title}</h3>
                    <p className="service-lead">{s.lead}</p>
                    <p className="service-text">{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <Projects />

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

          <section id="contacto" className="contact" aria-labelledby="contacto-titulo">
            <div className="wrap contact-grid">
              <div className="contact-copy">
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
