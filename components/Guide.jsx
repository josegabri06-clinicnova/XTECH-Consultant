import { Rich } from './Prose';
import { Row, Suma, Balanza, Repaso, Cartas, Puntos } from './GuideTools';
import { projects } from '../lib/content';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// «Pagos: cobrar con tarjeta…» → { t: 'Pagos', d: 'Cobrar con tarjeta…' }. Si la sección trae
// frases cortas propias, el punto entero queda como explicación.
const items = (s) =>
  s.list.map((x, i) => {
    if (s.corto) return { t: s.corto[i], d: x };
    const k = x.indexOf(': ');
    return k > 0 ? { t: x.slice(0, k), d: cap(x.slice(k + 2)) } : { t: x, d: x };
  });

const ESCENA = { stayra: 'hotel', clinicnova: 'clinica', '4stancias': 'apartamentos', gastronova: 'restaurante' };

// Texto completo, plegado. Está en el HTML para Google y los buscadores con IA.
export function More({ label = 'Leer la explicación', p = [], list, after }) {
  const all = [...p, ...(after ? [after] : [])];
  if (!all.length && !list) return null;
  return (
    <details className="g-more">
      <summary>{label}</summary>
      <div>
        {p.map((t) => (
          <p key={t}><Rich text={t} /></p>
        ))}
        {list && (
          <ul>
            {list.map((t) => (
              <li key={t}><Rich text={t} /></li>
            ))}
          </ul>
        )}
        {after && <p><Rich text={after} /></p>}
      </div>
    </details>
  );
}

function View({ s }) {
  const more = <More label={s.mas} p={s.p} after={s.after} />;
  switch (s.ver) {
    case 'suma':
      return (
        <Suma items={items(s)} from="Desde 2.000 €">
          <h2>{s.h}</h2>
          {more}
        </Suma>
      );
    case 'filas':
      return (
        <div className="g-cols">
          <div>
            <h2>{s.h}</h2>
            {more}
          </div>
          <ul className="g-rows">
            {items(s).map((it) => (
              <Row key={it.t} {...it} />
            ))}
          </ul>
        </div>
      );
    case 'versus':
      return (
        <>
          <h2>{s.h}</h2>
          <div className="g-versus">
            {s.versus.map((v) => (
              <div key={v.t} className={v.si ? 'is-on' : ''}>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
          <More label={s.mas} p={s.p} list={s.list} after={s.after} />
        </>
      );
    case 'repaso':
      return (
        <Repaso items={items(s)}>
          <h2>{s.h}</h2>
          {more}
        </Repaso>
      );
    case 'cifras':
      return (
        <>
          <h2>{s.h}</h2>
          <dl className="g-cifras">
            {s.cifras.map((c) => (
              <div key={c.n}>
                <dt>{c.n}</dt>
                <dd>{c.t}</dd>
              </div>
            ))}
          </dl>
          {more}
          <div className="g-proys">
            {(s.proyectos || []).map((id) => {
              const p = projects.find((x) => x.id === id);
              return (
                <a key={id} href={`/proyectos/${p.slug}`}>
                  <img src={`/video/${ESCENA[id]}-h.webp`} alt="" width="1280" height="800" loading="lazy" decoding="async" />
                  <span>{p.name}</span>
                </a>
              );
            })}
          </div>
        </>
      );
    case 'frases':
      return (
        <>
          <h2>{s.h}</h2>
          <ul className="g-frases">
            {s.frases.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {more}
        </>
      );
    case 'cartas':
      return (
        <>
          <h2>{s.h}</h2>
          <Cartas items={s.list} title={s.h} copy={s.copiar} />
          {more}
        </>
      );
    case 'puntos':
      return (
        <>
          <h2>{s.h}</h2>
          <Puntos rows={s.puntos} />
          <More label={s.mas} p={s.p} list={s.list} after={s.after} />
        </>
      );
    case 'pasos':
      return (
        <>
          <h2>{s.h}</h2>
          <ol className="g-pasos">
            {s.list.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </>
      );
    default:
      return (
        <>
          <h2>{s.h}</h2>
          <More p={s.p} list={s.list} after={s.after} />
        </>
      );
  }
}

// Secciones de una guía. Las que se tocan (o la primera) van sobre el color de la guía.
export default function Guide({ sections }) {
  const out = [];
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    if (s.ver === 'balanza') {
      const next = sections[++i];
      out.push(
        <section key={s.h} className="g-sec">
          <div className="wrap">
            <Balanza
              left={{ h: s.h, items: items(s) }}
              right={{ h: next.h, items: items(next) }}
              more={<More label="Me reconozco en varias. ¿Y ahora?" p={next.p} after={next.after} />}
            />
          </div>
        </section>
      );
      continue;
    }
    out.push(
      <section key={s.h} className={`g-sec g-sec-${s.ver}`}>
        <div className="wrap">
          <View s={s} />
        </div>
      </section>
    );
  }
  return out;
}

// Tarjetas grandes de las guías, con su color y su dibujo.
export function GuideCards({ list, level = 2 }) {
  const H = `h${level}`;
  return (
    <div className="g-cards">
      {list.map((g) => (
        <a key={g.slug} href={`/guias/${g.slug}`} className={`g-card tone-${g.tone}`}>
          <H>{g.h1}</H>
          <img src={`/guias/${g.art}.webp`} alt="" width="900" height="900" loading="lazy" decoding="async" />
        </a>
      ))}
    </div>
  );
}
