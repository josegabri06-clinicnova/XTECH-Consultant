'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { store, emit, subscribe } from '../../lib/scene-store';
import { isLite, goLite } from '../../lib/lite';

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
// carga hasta el primer gesto (mover el ratón, tocar, hacer scroll o pulsar una tecla) o hasta
// pasados un par de segundos: así la página responde al instante y el texto se puede leer mientras tanto. Cuando la
// escena pinta su primer fotograma aparece con un fundido.
// Si el navegador no tiene WebGL o el equipo va justo, se pasa a la versión en vídeo.
export default function World() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (isLite()) return; // en móvil y tableta no hay 3D
    const root = document.documentElement;
    const unsub = subscribe((type) => {
      if (type === 'ready') root.classList.add('world-ready');
      if (type === 'slow') {
        // el ordenador no llega: se quita el 3D y entran los vídeos
        goLite();
        setOk(false);
        emit('lite');
      }
    });
    const opts = { passive: true, capture: true };
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      GESTURES.forEach((g) => window.removeEventListener(g, start, opts));
      if (!hasWebGL()) {
        store.ready = true;
        emit('ready');
        emit('slow');
        return;
      }
      store.loading = true;
      emit('loading');
      setOk(true);
    };

    GESTURES.forEach((g) => window.addEventListener(g, start, opts));
    // Si se entra con la página ya desplazada (recarga a mitad o enlace con #ancla), arranca ya.
    if (window.scrollY > 0 || window.location.hash) start();
    // Y si nadie toca nada, la portada cobra vida sola poco después de cargar.
    const alone = setTimeout(start, 2500);

    return () => {
      clearTimeout(alone);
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
