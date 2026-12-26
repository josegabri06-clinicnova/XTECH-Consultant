'use client';

import { useEffect, useId, useRef, useState } from 'react';

const euro = (n) => Math.round(n).toLocaleString('es-ES') + ' €';
const num = (n) => Math.round(n).toLocaleString('es-ES');

// Tareas de ejemplo por sector, con horas semanales orientativas que cada uno ajusta.
const SECTORS = [
  {
    id: 'hotel',
    label: 'Hotel',
    icon: '🛎️',
    tasks: [
      { t: 'Pasar reservas de Booking o Expedia a mano', h: 6 },
      { t: 'Coordinar limpieza por WhatsApp', h: 4 },
      { t: 'Cuadrar caja y pagos', h: 3 },
      { t: 'Responder dudas de huéspedes', h: 5 },
    ],
  },
  {
    id: 'clinica',
    label: 'Clínica',
    icon: '🩺',
    tasks: [
      { t: 'Confirmar citas por teléfono', h: 8 },
      { t: 'Recolocar cancelaciones', h: 4 },
      { t: 'Facturas y cobros', h: 3 },
      { t: 'Contestar WhatsApp de pacientes', h: 6 },
    ],
  },
  {
    id: 'restaurante',
    label: 'Restaurante',
    icon: '🍽️',
    tasks: [
      { t: 'Pasar comandas a cocina', h: 6 },
      { t: 'Pedidos a proveedores', h: 3 },
      { t: 'Gestionar reservas de mesa', h: 4 },
      { t: 'Cuadrar caja del día', h: 3 },
    ],
  },
  {
    id: 'otro',
    label: 'Otro negocio',
    icon: '🏢',
    tasks: [
      { t: 'Copiar datos entre programas', h: 6 },
      { t: 'Facturas y presupuestos', h: 4 },
      { t: 'Responder correos repetidos', h: 5 },
      { t: 'Informes en Excel', h: 3 },
    ],
  },
];

// Número que cuenta hasta su nuevo valor en vez de saltar.
function useTween(target, ms = 700) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setV(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf;
    const step = (now) => {
      const k = Math.min(1, (now - start) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      const val = a + (target - a) * e;
      setV(val);
      from.current = val;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

// Calculadora de ahorro: cuánto vale el tiempo que hoy se va en tareas manuales.
// Es una estimación con los datos que pone la persona; no promete ningún resultado.
export default function Calculator() {
  const id = useId();
  const [sector, setSector] = useState('hotel');
  const [tasks, setTasks] = useState(() => SECTORS[0].tasks.map((x) => ({ ...x, on: true })));
  const [cost, setCost] = useState(20);
  const [share, setShare] = useState(50);
  const [shown, setShown] = useState(false); // en móvil empieza plegada

  const pickSector = (s) => {
    setSector(s.id);
    setTasks(s.tasks.map((x) => ({ ...x, on: true })));
  };
  const toggle = (i) => setTasks((ts) => ts.map((x, k) => (k === i ? { ...x, on: !x.on } : x)));
  const bump = (i, d) => setTasks((ts) => ts.map((x, k) => (k === i ? { ...x, h: Math.max(1, Math.min(40, x.h + d)), on: true } : x)));

  const hours = tasks.reduce((a, x) => a + (x.on ? x.h : 0), 0);
  const freedHours = hours * 52 * (share / 100);
  const value = freedHours * cost;
  const weeks = freedHours / 40;
  const lit = Math.min(52, Math.round(weeks));

  const tValue = useTween(value);
  const tHours = useTween(freedHours);
  const tWeekly = useTween(hours, 400);

  return (
    <section className="calc calc2" aria-labelledby={`${id}-t`}>
      <div className="wrap">
        <div className="calc2-head">
          <div>
            <h2 id={`${id}-t`}>Calcula tu ahorro potencial.</h2>
          </div>
          <p>
            Elige tu sector, marca lo que hoy hacéis a mano y ajusta las horas. El resultado es el valor del tiempo que
            liberarías en un año; no descuenta el coste del proyecto ni es una promesa de resultado.
          </p>
        </div>

        <button type="button" className="btn btn-solid calc2-open" aria-expanded={shown} aria-controls={`${id}-g`} onClick={() => setShown(!shown)}>
          {shown ? 'Cerrar la calculadora' : 'Abrir la calculadora'}
        </button>

        <div className={`calc2-grid${shown ? ' is-shown' : ''}`} id={`${id}-g`}>
          <div className="calc2-input">
            <div className="calc2-sectors" role="radiogroup" aria-label="Tu sector">
              {SECTORS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={sector === s.id}
                  className="calc2-sector"
                  onClick={() => pickSector(s)}
                >
                  <span aria-hidden="true">{s.icon}</span> {s.label}
                </button>
              ))}
            </div>

            <p className="calc2-label">
              Tareas que hacéis a mano <span>{Math.round(tWeekly)} h/semana</span>
            </p>
            <ul className="calc2-tasks" key={sector}>
              {tasks.map((x, i) => (
                <li key={x.t} className={`calc2-task${x.on ? ' is-on' : ''}`} style={{ '--i': i }}>
                  <button type="button" className="calc2-check" aria-pressed={x.on} onClick={() => toggle(i)}>
                    <i aria-hidden="true" />
                    <span>{x.t}</span>
                  </button>
                  <div className="calc2-stepper" aria-label={`Horas a la semana: ${x.t}`}>
                    <button type="button" onClick={() => bump(i, -1)} aria-label="Una hora menos">
                      −
                    </button>
                    <output>{x.h} h</output>
                    <button type="button" onClick={() => bump(i, 1)} aria-label="Una hora más">
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <label className="calc2-range">
              <span>
                Coste por hora de quien las hace <output>{cost} €</output>
              </span>
              <input
                type="range"
                min="10"
                max="80"
                value={cost}
                style={{ '--fill': `${((cost - 10) / 70) * 100}%` }}
                onChange={(e) => setCost(+e.target.value)}
              />
            </label>
            <label className="calc2-range">
              <span>
                Parte que se podría automatizar <output>{share} %</output>
              </span>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={share}
                style={{ '--fill': `${((share - 10) / 80) * 100}%` }}
                onChange={(e) => setShare(+e.target.value)}
              />
            </label>
          </div>

          <div className="calc2-result" aria-live="polite">
            <p className="calc2-result-label">Al año podrías liberar</p>
            <p className="calc2-big">{euro(tValue)}</p>
            <p className="calc2-sub">
              en tiempo de trabajo: <strong>{num(tHours)} horas</strong>, unas <strong>{weeks.toFixed(1).replace('.', ',')} semanas</strong> de
              jornada completa.
            </p>

            <div className="calc2-year" aria-hidden="true">
              {Array.from({ length: 52 }, (_, i) => (
                <i key={i} className={i < lit ? 'is-lit' : ''} style={{ '--k': i }} />
              ))}
            </div>
            <p className="calc2-year-cap">
              Cada cuadro es una semana del año. Las iluminadas son las que dejarías de dedicar a tareas manuales.
            </p>

            <div className="calc2-bar" aria-hidden="true">
              <span style={{ '--w': `${share}%` }}>Automático</span>
              <span>A mano</span>
            </div>

            <a href="#contacto" className="btn btn-glow calc2-cta">
              Quiero recuperar ese tiempo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
