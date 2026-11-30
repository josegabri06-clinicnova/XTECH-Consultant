'use client';

import { useId, useState } from 'react';

const euro = (n) => n.toLocaleString('es-ES', { maximumFractionDigits: 0 }) + ' €';

// Calculadora de ahorro: cuánto vale el tiempo que hoy se va en tareas manuales.
// Es una estimación con los datos que pone la persona; no promete ningún resultado.
export default function Calculator() {
  const [hours, setHours] = useState(20);
  const [cost, setCost] = useState(25);
  const [share, setShare] = useState(50);
  const id = useId();

  const freedHours = Math.round(hours * 52 * (share / 100));
  const value = freedHours * cost;

  return (
    <section className="calc" aria-labelledby={`${id}-t`}>
      <div className="wrap calc-grid">
        <div className="calc-copy">
          <h2 id={`${id}-t`}>Calcula tu ahorro potencial.</h2>
          <p>
            Mueve los valores según tu caso. El resultado es el valor del tiempo que liberarías en un año; no descuenta el
            coste del proyecto ni es una promesa de resultado.
          </p>
        </div>

        <div className="calc-panel">
          <label className="calc-field">
            <span>
              Horas de tareas manuales a la semana <output>{hours} h</output>
            </span>
            <input type="range" min="2" max="80" value={hours} onChange={(e) => setHours(+e.target.value)} />
          </label>
          <label className="calc-field">
            <span>
              Coste por hora de quien las hace <output>{cost} €</output>
            </span>
            <input type="range" min="10" max="100" value={cost} onChange={(e) => setCost(+e.target.value)} />
          </label>
          <label className="calc-field">
            <span>
              Parte que se podría automatizar <output>{share} %</output>
            </span>
            <input type="range" min="10" max="90" step="5" value={share} onChange={(e) => setShare(+e.target.value)} />
          </label>

          <div className="calc-result" aria-live="polite">
            <p className="calc-big">{euro(value)}</p>
            <p>al año, equivalentes a {freedHours.toLocaleString('es-ES')} horas de trabajo liberadas.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
