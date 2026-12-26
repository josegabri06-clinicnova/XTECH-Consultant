// Capturas de las aplicaciones de verdad dentro de un marco de móvil o de ventana.
// Las imágenes salen de lib/content.js → projects[].shots (archivos en public/capturas).

export function Phone({ shot, className = '', eager }) {
  return (
    <span className={`dev dev-phone ${className}`}>
      <img src={`${shot.src}.webp`} alt={shot.alt} width={shot.w} height={shot.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </span>
  );
}

export function Win({ shot, className = '', sizes = '(max-width: 960px) 92vw, 640px', eager }) {
  return (
    <span className={`dev dev-win ${className}`}>
      <span className="dev-bar" aria-hidden="true">
        <i /><i /><i />
        <em>{shot.url}</em>
      </span>
      <img
        src={`${shot.src}.webp`}
        srcSet={`${shot.src}-720.webp 720w, ${shot.src}.webp ${shot.w}w`}
        sizes={sizes}
        alt={shot.alt}
        width={shot.w}
        height={shot.h}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  );
}

// Composición de un proyecto: tres móviles, ventana + móvil o dos ventanas.
export default function Shots({ project, eager }) {
  const { shots, id } = project;
  const phones = shots.filter((s) => s.kind === 'phone');
  const wins = shots.filter((s) => s.kind === 'win');
  const layout = wins.length === 0 ? 'phones' : phones.length ? 'mix' : 'wins';
  return (
    <div className={`shots shots-${layout} shots-${id}`}>
      {wins.map((s, i) => (
        <Win key={s.src} shot={s} className={`dev-${i + 1}`} eager={eager} />
      ))}
      {phones.map((s, i) => (
        <Phone key={s.src} shot={s} className={`dev-${i + 1}`} eager={eager} />
      ))}
    </div>
  );
}
