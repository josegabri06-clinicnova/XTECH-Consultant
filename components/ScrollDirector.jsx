'use client';

import { useEffect } from 'react';
import { isLite } from '../lib/lite';

// En ordenador descarga el director de scroll (scroll suave + escena 3D). En móvil y tableta
// no se carga nada: la página usa el scroll normal del teléfono.
export default function ScrollDirector() {
  useEffect(() => {
    if (isLite()) return;
    let stop;
    let cancelled = false;
    import('../lib/director3d').then((m) => {
      if (!cancelled) stop = m.startDirector();
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return null;
}
