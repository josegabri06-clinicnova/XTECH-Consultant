'use client';

import { anchorRef } from '../lib/scene-store';
import { HotelScreen, ClinicScreen, RestaurantScreen } from './scenes';

// Tres negocios, tres maquetas 3D modeladas en Blender. La sección se queda fija y,
// al hacer scroll, cambia de sector. Sin JavaScript se ven los tres capítulos apilados.
const chapters = [
  {
    id: 'hotel',
    sector: 'Hotel',
    title: 'Las reservas dejan de vivir en un cuaderno.',
    text: 'Booking, Expedia y la venta directa entran solas en un mismo calendario. Recepción, limpieza y mantenimiento ven lo suyo al momento.',
    note: 'Así funciona Stayra OS en un hotel en México.',
    href: '/proyectos/stayra-os',
    linkText: 'Ver el caso',
    Screen: HotelScreen,
  },
  {
    id: 'clinica',
    sector: 'Clínica',
    title: 'La agenda se confirma sola.',
    text: 'Cada paciente recibe un recordatorio por WhatsApp y confirma o cambia su cita sin que nadie tenga que llamarle.',
    note: 'ClinicNova está listo para tu clínica.',
    href: '/proyectos/clinicnova',
    linkText: 'Ver ClinicNova',
    Screen: ClinicScreen,
  },
  {
    id: 'restaurante',
    sector: 'Restaurante',
    title: 'La comanda llega a cocina antes que el camarero.',
    text: 'Cada pedido aparece en la pantalla de cocina con el tiempo que lleva y las alergias bien marcadas.',
    note: 'Para hostelería tenemos GastroNova.',
    href: '#contacto',
    linkText: 'Pide una demo',
    Screen: RestaurantScreen,
  },
];

export default function Story3D() {
  return (
    <section className="s3" data-story data-chapter="0" aria-labelledby="story-title">
      <div className="s3-sticky">
        <div className="wrap s3-grid">
          <div className="s3-copy">
            <h2 id="story-title" className="s3-title">
              Una tarea entra.<br />
              <span>El sistema responde.</span>
            </h2>
            <ol className="s3-progress" aria-hidden="true">
              {chapters.map((c, i) => (
                <li key={c.id} style={{ '--i': i }}>
                  <span>{c.sector}</span>
                  <i>
                    <b />
                  </i>
                </li>
              ))}
            </ol>
            <div className="s3-chapters">
              {chapters.map((c, i) => (
                <article key={c.id} className="s3-chapter" data-index={i}>
                  <p className="s3-sector">
                    <span>0{i + 1}</span> {c.sector}
                  </p>
                  <h3>{c.title}</h3>
                  <p className="s3-text">{c.text}</p>
                  <p className="s3-note">
                    {c.note} <a href={c.href}>{c.linkText}</a>
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="s3-stage" ref={anchorRef('story')} aria-hidden="true">
            {chapters.map(({ id, Screen }, i) => (
              <div key={id} className="s3-screen" data-index={i}>
                <Screen />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
