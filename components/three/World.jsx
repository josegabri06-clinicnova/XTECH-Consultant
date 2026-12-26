'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { store, emit, subscribe } from '../../lib/scene-store';
import { isLite } from '../../lib/lite';

const Experience = dynamic(() => import('./Experience'), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) || !!c.getContext('webgl');
  } catch {
    return false;
  }
}

// Primer gesto de la persona: a partir de aquí se descarga y monta la escena 3D.
const GESTURES = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown', 'scroll'];

// Lienzo 3D fijo detrás de toda la home. La escena (three.js, modelos y shaders) no se
// carga hasta el primer gesto (mover el ratón, tocar, hacer scroll o pulsar una tecla):
// así la página responde al instante y el texto se puede leer mientras tanto. Cuando la
// escena pinta su primer fotograma aparece con un fundido.
// Si el navegador no tiene WebGL, la web se ve igual pero con la imagen renderizada en
// Blender en la portada.
export default function World() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (isLite()) return; // en móvil y tableta no hay 3D
    const root = document.documentElement;
    const unsub = subscribe((type) => type === 'ready' && root.classList.add('world-ready'));
    const opts = { passive: true, capture: true };
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      GESTURES.forEach((g) => window.removeEventListener(g, start, opts));
      if (!hasWebGL()) {
        root.classList.add('no-webgl');
        store.ready = true;
        emit('ready');
        return;
      }
      store.loading = true;
      emit('loading');
      setOk(true);
    };

    GESTURES.forEach((g) => window.addEventListener(g, start, opts));
    // Si se entra con la página ya desplazada (recarga a mitad o enlace con #ancla), arranca ya.
    if (window.scrollY > 0 || window.location.hash) start();

    return () => {
      GESTURES.forEach((g) => window.removeEventListener(g, start, opts));
      unsub();
    };
  }, []);

  if (!ok) return null;
  return (
    <div className="world" aria-hidden="true">
      <Experience />
    </div>
  );
}
