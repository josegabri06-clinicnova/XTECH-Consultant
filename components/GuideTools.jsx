'use client';

import { useRef, useState } from 'react';

// Lo que se toca en las guías. Todo el texto está en el HTML del servidor (dentro de <details>),
// así que sin JavaScript se sigue pudiendo abrir y leer.

function useOpen(n) {
  const [open, setOpen] = useState(() => Array(n).fill(false));
  const toggle = (i) => (e) => {
    const v = e.currentTarget.open;
    setOpen((o) => (o[i] === v ? o : o.map((x, j) => (j === i ? v : x))));
  };
  return [open, toggle, open.filter(Boolean).length];
}

export function Row({ t, d, onToggle, mark }) {
  return (
    <li>
      <details className={mark ? 'g-row g-row-mark' : 'g-row'} onToggle={onToggle}>
        <summary>{t}</summary>
        <p>{d}</p>
      </details>
    </li>
  );
}

// Cuánto cuesta: cada cosa que marcas añade un bloque.
export function Suma({ items, from, children }) {
  const [open, toggle, n] = useOpen(items.length);
  const text = n === 0 ? 'Toca lo que necesitaría el tuyo.' : n < 3 ? 'Proyecto pequeño. Cabe en una primera versión.' : n < 5 ? 'Proyecto mediano. Mejor por fases.' : 'Proyecto grande. Por fases, cada una con su precio.';
  return (
    <div className="g-suma">
      <div className="g-suma-out">
        {children}
        <div className="g-suma-blocks" aria-hidden="true">
          {items.map((it, i) => (
            <i key={it.t} className={i < n ? 'is-on' : ''} />
          ))}
          <b>{from}</b>
        </div>
        <p role="status">{text}</p>
      </div>
      <ul className="g-rows">
        {items.map((it, i) => (
          <Row key={it.t} {...it} mark onToggle={toggle(i)} />
        ))}
      </ul>
    </div>
  );
}

// ¿Estándar o a medida? Marcas las frases que te suenan y la barra se inclina.
export function Balanza({ left, right, more }) {
  const [, tl, nl] = useOpen(left.items.length);
  const [, tr, nr] = useOpen(right.items.length);
  const a = nl / left.items.length;
  const b = nr / right.items.length;
  const pos = nl + nr === 0 ? 50 : 50 + (b - a) * 50;
  const text =
    nl + nr === 0
      ? 'Toca las frases que te suenen.'
      : Math.abs(a - b) < 0.21
        ? 'Estás en medio: conecta lo que ya usas.'
        : a > b
          ? 'De momento te basta un programa estándar.'
          : 'Te compensa uno a medida.';
  return (
    <div className="g-bal">
      <div className="g-bal-out">
        <p role="status">{text}</p>
        <div className="g-bal-bar" aria-hidden="true">
          <span>Estándar</span>
          <div>
            <i style={{ left: `${pos}%` }} />
          </div>
          <span>A medida</span>
        </div>
      </div>
      {[
        [left, tl],
        [right, tr],
      ].map(([s, tg]) => (
        <div key={s.h}>
          <h2>{s.h}</h2>
          <ul className="g-rows">
            {s.items.map((it, i) => (
              <Row key={it.t} {...it} mark onToggle={tg(i)} />
            ))}
          </ul>
          {s === right && more}
        </div>
      ))}
    </div>
  );
}

// Lista para repasar un presupuesto: vas marcando lo que sí trae.
export function Repaso({ items, children }) {
  const [, toggle, n] = useOpen(items.length);
  const text = n === 0 ? 'Coge el presupuesto que te han dado y marca lo que trae.' : n < items.length ? 'Pregunta por lo que falta.' : 'Está completo.';
  return (
    <div className="g-cols g-repaso">
      <div>
        {children}
        <div className="g-repaso-out">
          <p className="g-puntos-n" aria-hidden="true">
            <strong>{n}</strong>
            <span>de {items.length}</span>
          </p>
          <p role="status">{text}</p>
        </div>
      </div>
      <ul className="g-rows">
        {items.map((it, i) => (
          <Row key={it.t} {...it} mark onToggle={toggle(i)} />
        ))}
      </ul>
    </div>
  );
}

// Preguntas en cartas que se pasan con el dedo.
export function Cartas({ items, title, copy }) {
  const ref = useRef(null);
  const [done, setDone] = useState(false);
  const go = (d) => {
    const el = ref.current;
    el.scrollBy({ left: d * (el.firstElementChild.offsetWidth + 14), behavior: 'smooth' });
  };
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n\n${items.map((q, i) => `${i + 1}. ${q}`).join('\n')}`);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    } catch {
      /* sin permiso para copiar: las preguntas se pueden seleccionar a mano */
    }
  };
  return (
    <div className="g-cartas">
      <ol ref={ref} tabIndex={0} aria-label={title}>
        {items.map((q, i) => (
          <li key={q}>
            <span aria-hidden="true">{i + 1}</span>
            <p>{q}</p>
          </li>
        ))}
      </ol>
      <div className="g-cartas-ctl">
        <button type="button" onClick={() => go(-1)} aria-label="Pregunta anterior">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Pregunta siguiente">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        {copy && (
          <button type="button" className="g-copy" onClick={onCopy}>
            <span role="status">{done ? 'Copiadas' : copy}</span>
          </button>
        )}
      </div>
    </div>
  );
}

// Puntúa una tarea con tres respuestas.
export function Puntos({ rows }) {
  const [v, setV] = useState(() => rows.map(() => 0));
  const left = v.filter((x) => !x).length;
  const sum = v.reduce((a, b) => a + b, 0);
  const text = left === rows.length ? 'Piensa en una tarea que os quite tiempo y responde.' : left ? `Te ${left === 1 ? 'falta una respuesta' : `faltan ${left} respuestas`}.` : sum >= 7 ? 'Empieza por esta.' : sum >= 5 ? 'Buena candidata. Compárala con otra.' : 'Déjala para más adelante.';
  return (
    <div className="g-puntos">
      <div>
        {rows.map((r, i) => (
          <fieldset key={r.q}>
            <legend>{r.q}</legend>
            {r.o.map((o, j) => (
              <label key={o}>
                <input type="radio" name={`p${i}`} checked={v[i] === j + 1} onChange={() => setV((x) => x.map((y, k) => (k === i ? j + 1 : y)))} />
                <span>{o}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="g-puntos-out">
        <p className="g-puntos-n" aria-hidden="true">
          <strong>{sum}</strong>
          <span>de 9</span>
        </p>
        <p role="status">{text}</p>
      </div>
    </div>
  );
}
