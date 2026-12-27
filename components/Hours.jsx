'use client';

import { useState } from 'react';

// Una sola pregunta y un solo número. Es una multiplicación (horas × 52 semanas), no una promesa.
export default function Hours() {
  const [h, setH] = useState(8);
  const year = h * 52;
  const weeks = Math.round(year / 40);

  return (
    <section className="hrs" aria-labelledby="horas-titulo">
      <div className="wrap">
        <h2 id="horas-titulo">
          <label htmlFor="horas">¿Cuántas horas a la semana se os van en papeleo?</label>
        </h2>
        <div className="hrs-ctl">
          <output htmlFor="horas" className="hrs-in">{h} h</output>
          <input
            id="horas"
            type="range"
            min="1"
            max="40"
            value={h}
            onChange={(e) => setH(+e.target.value)}
            style={{ '--v': `${((h - 1) / 39) * 100}%` }}
          />
        </div>
        <p className="hrs-out" aria-live="polite">
          <strong>{year.toLocaleString('es-ES', { useGrouping: 'always' })}</strong>
          <span>horas al año</span>
        </p>
        <div className="hrs-weeks" aria-hidden="true">
          {Array.from({ length: 52 }, (_, i) => (
            <i key={i} className={i < weeks ? 'is-on' : undefined} />
          ))}
        </div>
        <p className="hrs-note">
          {weeks === 1 ? 'Es 1 semana entera de trabajo.' : `Son ${weeks} semanas enteras de trabajo.`}{' '}
          <a href="#contacto">Vamos a quitártelas</a>
        </p>
      </div>
    </section>
  );
}
