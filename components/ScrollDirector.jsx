'use client';

import { useEffect } from 'react';
import { isLite } from '../lib/lite';
import { subscribe } from '../lib/scene-store';

// Descarga el director que toca: el del 3D en ordenador o el de los vídeos en móvil.
export default function ScrollDirector() {
  useEffect(() => {
    let stop;
    let dead = false;
    const run = (loader) =>
      loader.then((m) => {
        if (dead) return;
        stop?.();
        stop = m.start();
      });
    run(isLite() ? import('../lib/director-lite') : import('../lib/director3d'));
    const unsub = subscribe((type) => type === 'lite' && run(import('../lib/director-lite')));
    return () => {
      dead = true;
      unsub();
      stop?.();
    };
  }, []);

  return null;
}
