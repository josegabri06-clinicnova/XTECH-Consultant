'use client';

import { useEffect, useRef, useState } from 'react';

// Pestañas de los proyectos en móvil: las tarjetas se deslizan con el dedo (scroll nativo) y
// arriba se ve de un vistazo para qué negocios hemos trabajado. En ordenador no se muestran.
export default function ProjectTabs({ items }) {
  const [active, setActive] = useState(items[0].slug);
  const nav = useRef(null);

  useEffect(() => {
    const cards = items.map((it) => document.getElementById(`proyecto-${it.slug}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('proyecto-', ''))),
      { root: cards[0]?.parentElement, threshold: 0.6 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [items]);

  const go = (slug) => {
    const card = document.getElementById(`proyecto-${slug}`);
    const list = card?.parentElement;
    if (list) list.scrollTo({ left: card.offsetLeft - list.firstElementChild.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div className="pj-tabs" ref={nav} role="group" aria-label="Elegir proyecto">
      {items.map((it) => (
        <button key={it.slug} type="button" aria-pressed={active === it.slug} onClick={() => go(it.slug)}>
          {it.label}
        </button>
      ))}
    </div>
  );
}
