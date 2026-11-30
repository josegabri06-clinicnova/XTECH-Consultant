'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  HotelPaper,
  HotelScreen,
  ClinicPaper,
  ClinicScreen,
  RestaurantPaper,
  RestaurantScreen,
} from './scenes';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Momento principal de la web: la escena se queda fija y, al hacer scroll, el papel de cada
// negocio se transforma en su sistema. Sin JavaScript, en móvil o con "reducir movimiento",
// los tres capítulos se muestran apilados y completos (estado base en CSS).

const chapters = [
  {
    id: 'hotel',
    sector: 'Hotel',
    title: 'Las reservas dejan de vivir en un cuaderno.',
    text: 'Booking, Expedia y la venta directa entran solas en un mismo calendario. Recepción, limpieza y mantenimiento ven lo suyo al momento.',
    note: 'Así funciona Stayra OS en un hotel en México.',
    href: '#proyectos',
    linkText: 'Ver el caso',
    Paper: HotelPaper,
    Screen: HotelScreen,
    parts: '.cal-stay',
    from: { scaleX: 0, transformOrigin: 'left center' },
  },
  {
    id: 'clinica',
    sector: 'Clínica',
    title: 'La agenda se confirma sola.',
    text: 'Cada paciente recibe un recordatorio por WhatsApp y confirma o cambia su cita sin que nadie tenga que llamarle.',
    note: 'ClinicNova está listo y buscamos clínicas piloto.',
    href: '#contacto',
    linkText: 'Quiero probarlo',
    Paper: ClinicPaper,
    Screen: ClinicScreen,
    parts: '.agenda-row, .wa',
    from: { opacity: 0, x: 28 },
  },
  {
    id: 'restaurante',
    sector: 'Restaurante',
    title: 'La comanda llega a cocina antes que el camarero.',
    text: 'Cada pedido aparece en la pantalla de cocina con el tiempo que lleva y las alergias bien marcadas.',
    note: 'Para hostelería tenemos GastroNova y buscamos restaurantes piloto.',
    href: '#contacto',
    linkText: 'Quiero probarlo',
    Paper: RestaurantPaper,
    Screen: RestaurantScreen,
    parts: '.kds-order',
    from: { opacity: 0, y: -24 },
  },
];

export default function ScrollStory() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        const section = root.current;
        section.classList.add('is-enhanced');

        const blocks = gsap.utils.toArray(section.querySelectorAll('.chapter-block'));
        const fills = gsap.utils.toArray(section.querySelectorAll('.story-progress-fill'));
        const labels = gsap.utils.toArray(section.querySelectorAll('.story-progress li'));

        // El capítulo activo recibe los clics; los demás siguen en el documento (y para lectores
        // de pantalla) pero sin capturar el puntero mientras están transparentes.
        const setActive = (index) => {
          labels.forEach((el, i) => el.classList.toggle('is-active', i === index));
          blocks.forEach((el, i) => el.classList.toggle('is-current', i === index));
        };

        // Estado inicial: solo el primer capítulo, en papel.
        blocks.forEach((block, i) => {
          const copy = block.querySelector('.chapter-copy');
          const scene = block.querySelector('.scene');
          const screen = block.querySelector('.scene-screen');
          if (i > 0) {
            gsap.set(copy, { opacity: 0, y: 24 });
            gsap.set(scene, { opacity: 0, y: 40 });
          }
          gsap.set(screen, { opacity: 0, y: 48, scale: 0.97 });
        });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: section.querySelector('.story-pin'),
            start: 'top top',
            end: () => '+=' + window.innerHeight * 3.4,
            pin: true,
            scrub: 0.6,
            // Sin inercia: el imán solo lleva a la pausa de lectura más cercana en la dirección del scroll.
            snap: { snapTo: 'labelsDirectional', inertia: false, duration: { min: 0.25, max: 0.7 }, delay: 0.15, ease: 'power1.inOut' },
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const t = self.animation ? self.animation.time() : 0;
              const index = t < tl.labels.c1 ? 0 : t < tl.labels.c2 ? 1 : 2;
              setActive(index);
            },
          },
        });

        tl.addLabel('c0', 0);

        blocks.forEach((block, i) => {
          const chapter = chapters[i];
          const scene = block.querySelector('.scene');
          const paper = block.querySelector('.scene-paper');
          const screen = block.querySelector('.scene-screen');
          const parts = block.querySelectorAll(chapter.parts);
          const start = tl.labels[`c${i}`];

          // Lectura inicial del papel, después la transformación.
          tl.to(paper, { xPercent: -16, yPercent: 8, rotate: -8, scale: 0.9, duration: 1 }, start + 0.35)
            .to(screen, { opacity: 1, y: 0, scale: 1, duration: 0.9 }, start + 0.45)
            .from(parts, { ...chapter.from, duration: 0.6, stagger: 0.09, ease: 'power2.out' }, start + 0.85)
            .fromTo(fills[i], { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 2.1 }, start)
            .addLabel(`hold${i}`, start + 1.75);

          if (i < blocks.length - 1) {
            const next = blocks[i + 1];
            const exitAt = start + 2.5;
            tl.to(block.querySelector('.chapter-copy'), { opacity: 0, y: -24, duration: 0.5 }, exitAt)
              .to(scene, { opacity: 0, y: -40, duration: 0.5 }, exitAt)
              .to(next.querySelector('.chapter-copy'), { opacity: 1, y: 0, duration: 0.5 }, exitAt + 0.3)
              .to(next.querySelector('.scene'), { opacity: 1, y: 0, duration: 0.5 }, exitAt + 0.3)
              .addLabel(`c${i + 1}`, exitAt + 0.8);
          } else {
            tl.to({}, { duration: 0.6 }, start + 2.1); // pausa final para leer antes de soltar
          }
        });

        setActive(0);

        return () => {
          section.classList.remove('is-enhanced');
          labels.forEach((el) => el.classList.remove('is-active'));
          blocks.forEach((el) => el.classList.remove('is-current'));
        };
      });
    },
    { scope: root }
  );

  return (
    <section className="story" ref={root} aria-labelledby="story-title">
      <div className="story-pin">
        <div className="wrap story-inner">
          <div className="story-head">
            <h2 id="story-title" className="story-title">Una tarea entra. El sistema responde.</h2>
            <ol className="story-progress" aria-hidden="true">
              {chapters.map((c) => (
                <li key={c.id}>
                  <span>{c.sector}</span>
                  <i className="story-progress-track">
                    <i className="story-progress-fill" />
                  </i>
                </li>
              ))}
            </ol>
          </div>

          <div className="story-blocks">
            {chapters.map(({ id, sector, title, text, note, href, linkText, Paper, Screen }) => (
              <div key={id} className="chapter-block" id={`historia-${id}`}>
                <article className="chapter-copy">
                  <p className="chapter-sector">{sector}</p>
                  <h3 className="chapter-title">{title}</h3>
                  <p className="chapter-text">{text}</p>
                  <p className="chapter-note">
                    {note} <a href={href}>{linkText}</a>
                  </p>
                </article>
                <div className="scene" aria-hidden="true">
                  <div className="scene-paper">
                    <Paper />
                  </div>
                  <div className="scene-screen">
                    <Screen />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
