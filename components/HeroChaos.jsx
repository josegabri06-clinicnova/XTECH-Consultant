'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Portada: una mesa llena de notas del día a día de un negocio. Al hacer scroll, las notas
// se ordenan y forman la X del logo de XTech. Sin animaciones, la mesa se queda tal cual
// y todo el texto y las acciones siguen visibles.

// kind: postit | paper | ticket. x/y en % del área; r en grados.
const notes = [
  { text: 'llamar a Carmen para confirmar', kind: 'postit', x: 6, y: 4, r: -6 },
  { text: 'Mesa 6: ¿sin gluten?', kind: 'ticket', x: 31, y: 1, r: 4 },
  { text: '¿cobrado el depósito de Ruiz?', kind: 'paper', x: 52, y: 8, r: -3 },
  { text: '¡duplicada con la 104!', kind: 'postit', x: 77, y: 3, r: 7 },
  { text: 'factura 23 pendiente', kind: 'paper', x: 86, y: 29, r: -8 },
  { text: 'devolver 3 llamadas', kind: 'postit', x: 63, y: 37, r: 5 },
  { text: 'pedido proveedor: aceite y harina', kind: 'ticket', x: 41, y: 45, r: -5 },
  { text: 'turno del sábado ??', kind: 'paper', x: 12, y: 38, r: 6 },
  { text: 'limpieza hab. 104 antes de las 2', kind: 'postit', x: 80, y: 60, r: -4 },
  { text: 'presupuesto Martínez: rehacer', kind: 'paper', x: 56, y: 66, r: 3 },
  { text: 'IVA del trimestre!!', kind: 'postit', x: 68, y: 82, r: -7 },
  { text: 'Booking: reserva del 12 al 15', kind: 'ticket', x: 88, y: 84, r: 6 },
];

// Puntos de la X del logo (fracciones de su caja). Trazo largo, trazo corto y paralelogramo.
const targets = [
  ...Array.from({ length: 7 }, (_, i) => ({ fx: 0.1 + i * 0.13, fy: 0.08 + i * 0.14, stroke: 'a' })),
  ...Array.from({ length: 4 }, (_, i) => ({ fx: 0.1 + i * 0.1, fy: 0.92 - i * 0.11, stroke: 'b' })),
  { fx: 0.8, fy: 0.13, stroke: 'p' },
];
// Qué nota va a cada punto: la nota índigo final es "¡duplicada con la 104!".
const order = [0, 2, 5, 6, 9, 8, 11, 7, 1, 10, 4, 3];

export default function HeroChaos() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Llegada de las notas al cargar: una sola coreografía, también en móvil.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(root.current.querySelectorAll('.note-in'), {
          y: -70,
          opacity: 0,
          rotate: () => gsap.utils.random(-14, 14),
          duration: 0.9,
          ease: 'expo.out',
          stagger: { each: 0.055, from: 'random' },
          delay: 0.15,
        });
        gsap.from(root.current.querySelectorAll('.hx-line'), {
          yPercent: 40,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.12,
        });
      });

      // Escritorio: la mesa se queda fija y las notas forman la X.
      mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        const section = root.current;
        const pin = section.querySelector('.hx-pin');
        const mark = section.querySelector('.hx-mark');
        const noteEls = gsap.utils.toArray(section.querySelectorAll('.note'));
        section.classList.add('is-enhanced');

        // Ángulo de los trazos según la caja real de la marca.
        const strokeAngle = () => {
          const m = mark.getBoundingClientRect();
          return (Math.atan2(m.height, m.width) * 180) / Math.PI;
        };

        // Distancia desde el centro de cada nota (sin contar su desplazamiento actual) hasta su
        // punto en la X. Girar o escalar no mueve el centro, así que basta con restar x/y.
        const delta = (el, t, axis) => {
          const m = mark.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          if (axis === 'x') return m.left + t.fx * m.width - (r.left + r.width / 2 - gsap.getProperty(el, 'x'));
          return m.top + t.fy * m.height - (r.top + r.height / 2 - gsap.getProperty(el, 'y'));
        };

        const tl = gsap.timeline({
          defaults: { ease: 'power3.inOut' },
          scrollTrigger: {
            trigger: pin,
            start: 'top 68px', // justo bajo la cabecera fija
            end: () => '+=' + window.innerHeight * 1.3,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        order.forEach((noteIndex, slot) => {
          const el = noteEls[noteIndex];
          const t = targets[slot];
          const inner = el.querySelector('.note-in');
          const text = el.querySelector('.note-text');
          const isAccent = t.stroke === 'p';
          const angle = () => (t.stroke === 'a' ? strokeAngle() : t.stroke === 'b' ? -strokeAngle() : 0);
          const at = 0.05 + slot * 0.035;

          tl.to(
            el,
            {
              x: () => delta(el, t, 'x'),
              y: () => delta(el, t, 'y'),
              rotation: angle,
              scale: isAccent ? 0.5 : 0.36,
              duration: 1,
            },
            at
          )
            .to(text, { opacity: 0, duration: 0.35 }, at + 0.1)
            .to(
              inner,
              {
                backgroundColor: isAccent ? '#4B4AE4' : '#121B2A',
                borderRadius: 4,
                skewX: isAccent ? -40 : 0,
                boxShadow: '0 0 0 rgba(0,0,0,0)',
                duration: 0.6,
              },
              at + 0.35
            );
        });

        tl.to(section.querySelector('.hx-l1'), { opacity: 0.18, duration: 0.6 }, 0.35)
          .to(section.querySelector('.hx-cue'), { opacity: 0, duration: 0.3 }, 0)
          // Al final, la X dibujada por las notas da paso al símbolo real del logo.
          .to(mark, { opacity: 1, duration: 0.35 }, 1.42)
          .to(noteEls, { opacity: 0, duration: 0.35 }, 1.5)
          .to({}, { duration: 0.35 }); // pausa para ver el resultado antes de soltar

        return () => section.classList.remove('is-enhanced');
      });
    },
    { scope: root }
  );

  return (
    <section className="hx" ref={root} aria-labelledby="hero-title">
      <div className="hx-pin">
        <div className="hx-desk">
          <div className="hx-notes" aria-hidden="true">
            {notes.map((n, i) => (
              <div
                key={n.text}
                className={`note note-${n.kind}`}
                style={{ left: `${n.x}%`, top: `${n.y}%`, '--r': `${n.r}deg`, zIndex: i }}
              >
                <div className="note-in">
                  <span className="note-text">{n.text}</span>
                </div>
              </div>
            ))}
          </div>

          <img className="hx-mark" src="/brand/xtech-symbol.svg" alt="" width="635" height="536" aria-hidden="true" />

          <h1 id="hero-title" className="hx-title">
            <span className="hx-line hx-l1">Del papel</span>
            <span className="hx-line hx-l2">al sistema.</span>
          </h1>
        </div>

        <div className="wrap hx-foot">
          <p className="hx-lede">
            Somos XTech, un estudio de dos personas en Murcia. Hacemos el software a medida que ordena clínicas,
            restaurantes, hoteles y cualquier negocio que hoy se organiza con notas, Excel y WhatsApp.
          </p>
          <div className="hx-actions">
            <a href="#contacto" className="btn btn-solid">Reservar llamada gratuita</a>
            <a href="#trabajo" className="text-link">Ver el caso del hotel</a>
          </div>
          <p className="hx-cue" aria-hidden="true">Desliza y lo ordenamos</p>
        </div>
      </div>
    </section>
  );
}
