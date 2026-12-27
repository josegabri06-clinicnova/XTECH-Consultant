import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Loader from '../components/Loader';
import ScrollDirector from '../components/ScrollDirector';
import World from '../components/three/World';
import Hero3D from '../components/Hero3D';
import Businesses, { Backdrop } from '../components/Businesses';
import Services from '../components/Services';
import Hours from '../components/Hours';
import BookingCalendar from '../components/BookingCalendar';
import ContactStage from '../components/ContactStage';
import Faq from '../components/Faq';
import { method } from '../lib/content';
import { empresa } from '../lib/empresa';
import { whatsappHref } from '../components/WhatsAppButton';

// Portada. El mismo HTML con dos puestas en escena (ver lib/lite.js):
//  - ordenador: <Backdrop/> (telones de color) + <World/> (lienzo 3D en vivo), fijos detrás
//  - móvil: cada escena es un vídeo a pantalla completa y no se carga nada de 3D
export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Loader />
      <ScrollDirector />
      <Backdrop />
      <World />

      <div className="page page-3d">
        <SiteHeader />

        <main id="contenido">
          <div>
            <Hero3D />
            <Businesses />
          </div>
          <Services />

          <div data-opaque>
            <Hours />

            <section id="metodo" className="mtd" aria-labelledby="metodo-titulo">
              <div className="wrap">
                <h2 id="metodo-titulo">Cómo trabajamos</h2>
                <ol>
                  {method.map((m, i) => (
                    <li key={m.title}>
                      <span aria-hidden="true">{i + 1}</span>
                      <h3>{m.title}</h3>
                      <p>{m.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <Faq />
          </div>

          <section id="contacto" className="contact contact-3d" aria-labelledby="contacto-titulo">
            <div className="wrap contact-grid">
              <div className="contact-copy">
                <ContactStage />
                <h2 id="contacto-titulo">Cuéntanos tu negocio.</h2>
                <p>Una hora por videollamada, gratis. Te decimos por dónde empezar y cuánto cuesta.</p>
                <p className="contact-alt">
                  <a href={whatsappHref} target="_blank" rel="noopener">WhatsApp</a>
                  <a href={`tel:${empresa.telefono}`}>{empresa.telefonoVisible}</a>
                  <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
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
