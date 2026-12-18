'use client';

import { useEffect, useState } from 'react';
import { store, subscribe } from '../lib/scene-store';
import { symbolPieces, symbolViewBox } from '../lib/logo-pieces';

// Intro de marca: el logo se monta pieza a pieza. La escena 3D solo se carga con el primer
// gesto (ver three/World.jsx), así que si nadie ha tocado nada la intro se retira sola al
// terminar su animación. Si la escena ya se está cargando, espera a su primer fotograma
// (como mucho 6 s desde que se abrió la página).
export default function Loader() {
  const [state, setState] = useState('on'); // on | leaving | off

  useEffect(() => {
    const leave = () => {
      setState((s) => (s === 'on' ? 'leaving' : s));
      setTimeout(() => setState('off'), 900);
    };
    if (store.ready) leave();
    const unsub = subscribe((type) => type === 'ready' && leave());
    const intro = setTimeout(() => !store.loading && leave(), 1400);
    const max = setTimeout(leave, 6000);
    return () => {
      unsub();
      clearTimeout(intro);
      clearTimeout(max);
    };
  }, []);

  if (state === 'off') return null;
  return (
    <div className={`loader${state === 'leaving' ? ' is-leaving' : ''}`} aria-hidden="true">
      <svg className="loader-mark" viewBox={symbolViewBox}>
        {symbolPieces.map((p, i) => (
          <path
            key={p.id}
            d={p.d}
            fill={p.accent ? '#4B4AE4' : '#F6F6F1'}
            fillRule="evenodd"
            style={{ animationDelay: `${i * 0.12}s` }}
            className={`loader-piece loader-${p.id}`}
          />
        ))}
      </svg>
      <span className="loader-bar"><i /></span>
    </div>
  );
}
