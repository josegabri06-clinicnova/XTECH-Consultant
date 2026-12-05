'use client';

import { anchorRef } from '../lib/scene-store';

// Hueco donde el logo 3D vuelve a aparecer al final de la página.
export default function ContactStage() {
  return <div className="c3-stage" ref={anchorRef('contact')} aria-hidden="true" />;
}
