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

export default function Prose({ sections, ordered = false, level = 2 }) {
  const H = `h${level}`;
  return (
    <div className="lp-prose">
      {sections.map((s) => {
        const List = s.ordered || ordered ? 'ol' : 'ul';
        return (
          <section key={s.h} className="lp-prose-block">
            <H>{s.h}</H>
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
          </section>
        );
      })}
    </div>
  );
}
