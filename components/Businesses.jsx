import { businesses } from '../lib/content';
import LoopVideo from './LoopVideo';

// Un negocio por pantalla: su maqueta, su color y un móvil con el programa de verdad.
// En ordenador la escena está en el lienzo 3D y el color y la palabra en <Backdrop/>;
// en móvil va todo dentro del vídeo y cada pantalla se desliza por encima de la anterior.
export default function Businesses() {
  return (
    <section id="proyectos" className="biz" aria-label="Programas que ya hemos hecho">
      {businesses.map((b) => (
        <article key={b.scene} id={`negocio-${b.scene}`} className={`biz-item tone-${b.scene}`} data-biz data-scene>
          <div className="biz-view">
            <LoopVideo name={b.scene} />
            <div className="wrap biz-copy">
              <h2 className="sr-only">{b.word}</h2>
              <p className="biz-line">{b.line}</p>
              <p className="biz-credit">
                <a href={b.href}>{b.cta}</a>
                <span>{b.credit}</span>
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

// Fondo de ordenador: un telón de color por negocio con su nombre en gigante, detrás del 3D.
export function Backdrop() {
  return (
    <div className="world-bg" aria-hidden="true">
      {businesses.map((b) => (
        <div key={b.scene} className={`tone tone-${b.scene}`} data-tone>
          <span>{b.word}</span>
        </div>
      ))}
      <div className="tone tone-dark" data-tone />
    </div>
  );
}
