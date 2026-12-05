'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { store, emit } from '../../lib/scene-store';

const Experience = dynamic(() => import('./Experience'), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) || !!c.getContext('webgl');
  } catch {
    return false;
  }
}

// Lienzo 3D fijo detrás de toda la home. Si el navegador no tiene WebGL, la web se ve
// igual pero con la imagen renderizada en Blender en la portada.
export default function World() {
  const [ok, setOk] = useState(null);
  useEffect(() => {
    const yes = hasWebGL();
    setOk(yes);
    if (!yes) {
      document.documentElement.classList.add('no-webgl');
      store.ready = true;
      emit('ready');
    }
  }, []);
  if (!ok) return null;
  return (
    <div className="world" aria-hidden="true">
      <Experience />
    </div>
  );
}
