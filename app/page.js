import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import HeroArtifact from '../components/HeroArtifact';
import BookingCalendar from '../components/BookingCalendar';

const stayraModules = [
  {
    title: 'Reservas y calendario',
    text: 'Las reservas de Booking, Expedia y venta directa entran solas al calendario a través de Beds24. El equipo ve la ocupación real en una sola pantalla.',
  },
  {
    title: 'Una vista para cada puesto',
    text: 'Administración, recepción, limpieza y mantenimiento entran con su propio PIN y solo ven lo que necesitan para su trabajo.',
  },
  {
    title: 'Caja y finanzas',
    text: 'Ingresos, gastos y fondos organizados por sobres, con la parte financiera protegida para que solo la vea la dirección.',
  },
  {
    title: 'Cotizaciones y pagos',
    text: 'Los huéspedes piden precio y envían el justificante de su transferencia desde la web, y la reserva se actualiza sin pasar por recepción.',
  },
  {
    title: 'Datos de los huéspedes',
    text: 'Cada huésped completa sus datos desde el móvil antes de llegar, y recepción los tiene listos en el check-in.',
  },
  {
    title: 'Asistente con IA',
    text: 'Un copiloto integrado responde preguntas del equipo sobre reservas y operación con los datos del propio hotel.',
  },
];

const products = [
  {
    sector: 'Hoteles',
    name: 'Stayra OS',
    text: 'Gestión completa del hotel: reservas multicanal, equipos, caja y huéspedes.',
    status: 'En uso en un hotel. Preparando la versión para más hoteles.',
  },
  {
    sector: 'Apartamentos turísticos',
    name: '4Stancias',
    text: 'Calendarios de todas las plataformas sincronizados, mensajes automáticos al huésped, check-in digital con parte de viajeros y avisos al equipo de limpieza.',
    status: null,
  },
  {
    sector: 'Clínicas',
    name: 'ClinicNova',
    text: 'Citas online, recordatorios por WhatsApp para confirmar o cambiar la cita y cobros con tarjeta.',
    status: 'Listo. Buscamos las primeras clínicas piloto.',
  },
  {
    sector: 'Restaurantes',
    name: 'GastroNova',
    text: 'Software de gestión pensado para el día a día de un restaurante.',
    status: 'Listo. Buscamos los primeros restaurantes piloto.',
  },
];

const services = [
  {
    title: 'Software a medida',
    text: 'Aplicaciones web y paneles internos diseñados alrededor de cómo trabaja tu equipo, no al revés.',
  },
  {
    title: 'Automatización de tareas',
    text: 'Conectamos el email, el WhatsApp, el calendario o la facturación para que nadie tenga que copiar datos de un sitio a otro.',
  },
  {
    title: 'Integraciones',
    text: 'Unimos tu sistema con las plataformas que ya usas, como Beds24, las plataformas de reservas, Stripe o tu programa de contabilidad.',
  },
  {
    title: 'Mantenimiento y mejoras',
    text: 'No desaparecemos después de la entrega. Damos soporte y seguimos mejorando el sistema cuando tu negocio cambia.',
  },
];

const steps = [
  {
    title: 'Llamada de diagnóstico',
    when: '1 hora, gratis',
    text: 'Nos cuentas cómo trabajáis y dónde se va el tiempo. Sales con ideas concretas aunque al final no trabajemos juntos.',
  },
  {
    title: 'Propuesta con precio cerrado',
    when: 'En una semana',
    text: 'Te enviamos por escrito qué vamos a construir, en qué plazo y cuánto cuesta. Lo que no está en la propuesta no se cobra.',
  },
  {
    title: 'Construcción con demos',
    when: 'Cada dos semanas',
    text: 'Ves el software funcionando, lo pruebas y pides cambios antes de que sea tarde para hacerlos.',
  },
  {
    title: 'Puesta en marcha',
    when: 'Y después',
    text: 'Formamos a tu equipo, migramos lo que haga falta y nos quedamos para el soporte.',
  },
];

const faqs = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de lo que haya que construir. La mayoría de proyectos parten de 2.000 €, y siempre recibes un presupuesto cerrado antes de empezar.',
  },
  {
    q: '¿Cuánto se tarda?',
    a: 'Una automatización suele estar lista en dos a cuatro semanas. Un sistema completo lleva más; el plazo exacto va en la propuesta.',
  },
  {
    q: '¿Tengo que cambiar las herramientas que ya uso?',
    a: 'No necesariamente. Si algo funciona, lo conectamos en lugar de sustituirlo. Solo proponemos cambiar lo que te está frenando.',
  },
  {
    q: '¿Mi equipo tiene que saber de informática?',
    a: 'No. Diseñamos cada pantalla para quien la va a usar y formamos al equipo antes de ponerlo en marcha.',
  },
  {
    q: '¿Qué pasa después de la entrega?',
    a: 'Incluimos un periodo de soporte y, si lo necesitas, un plan de mantenimiento mensual para seguir mejorando el sistema.',
  },
  {
    q: '¿Trabajáis fuera de Murcia?',
    a: 'Sí. Trabajamos en remoto con negocios de toda España y también de México.',
  },
];

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <SiteHeader />

      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>Pasamos tu negocio del papel a un software hecho para él.</h1>
              <p className="lede">
                Somos XTech, un estudio de dos personas en Murcia. Diseñamos, programamos y mantenemos sistemas a medida para
                clínicas, restaurantes, hoteles y cualquier empresa con procesos que hoy se hacen a mano.
              </p>
              <div className="hero-actions">
                <a href="#contacto" className="btn btn-solid">Reservar llamada gratuita</a>
                <a href="#trabajo" className="text-link">Ver el caso del hotel</a>
              </div>
            </div>
            <HeroArtifact />
          </div>
        </section>

        <section id="trabajo" className="case">
          <div className="wrap">
            <div className="case-head">
              <p className="case-kicker">Caso real</p>
              <h2>Stayra OS, el sistema que construimos para un hotel en México</h2>
              <p className="case-intro">
                El hotel coordinaba reservas, limpieza, mantenimiento y caja entre varias herramientas, hojas de cálculo y
                mensajes. Le construimos un sistema propio en el que trabaja todo su equipo, cada persona desde su puesto.
              </p>
            </div>

            <dl className="modules">
              {stayraModules.map((m) => (
                <div key={m.title} className="module">
                  <dt>{m.title}</dt>
                  <dd>{m.text}</dd>
                </div>
              ))}
            </dl>

            <p className="case-next">
              Ahora estamos convirtiendo Stayra OS en un producto para otros hoteles. Si gestionas uno,{' '}
              <a href="#contacto">cuéntanos cómo trabajáis</a>.
            </p>
          </div>
        </section>

        <section className="products" aria-labelledby="productos-titulo">
          <div className="wrap">
            <h2 id="productos-titulo">Productos para empezar más rápido</h2>
            <p className="section-intro">
              Si tu negocio encaja con uno de estos sistemas, partimos de él y lo adaptamos. Cuesta menos y está listo antes que
              un desarrollo desde cero.
            </p>
            <ul className="product-list">
              {products.map((p) => (
                <li key={p.name} className="product">
                  <p className="product-sector">{p.sector}</p>
                  <h3 className="product-name">{p.name}</h3>
                  <p className="product-text">{p.text}</p>
                  {p.status && <p className="product-status">{p.status}</p>}
                </li>
              ))}
            </ul>

            <aside className="pilot">
              <h3>Programa piloto para clínicas y restaurantes</h3>
              <p>
                Buscamos los primeros negocios que usen ClinicNova y GastroNova. Lo instalamos en condiciones especiales y lo
                ajustamos a tu forma de trabajar a cambio de tu opinión sincera mientras lo usas.
              </p>
              <a href="#contacto" className="btn btn-outline">Quiero ser piloto</a>
            </aside>
          </div>
        </section>

        <section id="servicios" className="services">
          <div className="wrap">
            <h2>Qué hacemos</h2>
            <div className="service-grid">
              {services.map((s) => (
                <div key={s.title} className="service">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="metodo" className="method">
          <div className="wrap">
            <h2>Cómo trabajamos</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} className="step">
                  <span className="step-n" aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p className="step-when">{s.when}</p>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="estudio" className="studio">
          <div className="wrap studio-grid">
            <h2 className="studio-title">Somos dos personas.</h2>
            <div className="studio-text">
              <p>
                Cuando nos escribes, hablas con quien va a diseñar y programar tu sistema. No hay comerciales ni intermediarios,
                y lo que acordamos en la llamada es lo que se construye.
              </p>
              <p>
                Ser pequeños también significa que cogemos pocos proyectos a la vez. Preferimos hacer bien cuatro que mal veinte.
              </p>
            </div>
          </div>
        </section>

        <section className="faq" aria-labelledby="faq-titulo">
          <div className="wrap faq-grid">
            <h2 id="faq-titulo">Preguntas frecuentes</h2>
            <div className="faq-list">
              {faqs.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="contact">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <h2>Reserva una llamada de diagnóstico</h2>
              <p>
                Una hora por videollamada, sin coste ni compromiso. Repasamos cómo trabajáis, señalamos las tareas que más tiempo
                os quitan y te decimos con sinceridad si un sistema a medida merece la pena en tu caso.
              </p>
              <p className="contact-alt">
                ¿Prefieres escribir? <a href="mailto:xtechconsultantit@gmail.com">xtechconsultantit@gmail.com</a>
              </p>
            </div>
            <BookingCalendar />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
