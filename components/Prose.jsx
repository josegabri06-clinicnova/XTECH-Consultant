// Bloques de texto largo: { h, p: [...], list: [...], after }.
// Admite enlaces con la sintaxis [texto](/ruta) dentro del texto.

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function Rich({ text }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const external = /^https?:/.test(m[2]);
    out.push(
      <a key={m.index} href={m[2]} {...(external ? { rel: 'noopener', target: '_blank' } : {})}>
        {m[1]}
      </a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

// Texto plano (sin la sintaxis de enlaces), para los datos estructurados.
export const plain = (text) => text.replace(LINK, '$1');

function Body({ s, ordered }) {
  const List = s.ordered || ordered ? 'ol' : 'ul';
  return (
    <>
      {(s.p || []).map((t) => (
        <p key={t}>
          <Rich text={t} />
        </p>
      ))}
      {s.list && (
        <List>
          {s.list.map((t) => (
            <li key={t}>
              <Rich text={t} />
            </li>
          ))}
        </List>
      )}
      {s.after && (
        <p>
          <Rich text={s.after} />
        </p>
      )}
    </>
  );
}

// Con `fold` solo se ven los títulos y cada bloque se abre al tocarlo. El texto sigue en el HTML.
export default function Prose({ sections, ordered = false, level = 2, fold = false }) {
  const H = `h${level}`;
  if (fold)
    return (
      <div className="lp-prose lp-fold">
        {sections.map((s) => (
          <details key={s.h}>
            <summary>
              <H>{s.h}</H>
            </summary>
            <div>
              <Body s={s} ordered={ordered} />
            </div>
          </details>
        ))}
      </div>
    );
  return (
    <div className="lp-prose">
      {sections.map((s) => (
        <section key={s.h} className="lp-prose-block">
          <H>{s.h}</H>
          <Body s={s} ordered={ordered} />
        </section>
      ))}
    </div>
  );
}
