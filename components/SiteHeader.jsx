'use client';

import { useState } from 'react';

const links = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/sectores', label: 'Sectores' },
  { href: '/#proyectos', label: 'Proyectos' },
  { href: '/guias', label: 'Guías' },
  { href: '/empresa', label: 'Empresa' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="/" className="wordmark" aria-label="XTech Consultant, inicio">
          <img className="wm-symbol" src="/brand/xtech-symbol-ondark.svg" alt="" width="40" height="34" />
          <img className="wm-type" src="/brand/xtech-wordmark-light.svg" alt="" width="84" height="30" />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Principal">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/#contacto" className="btn btn-light btn-small" onClick={() => setOpen(false)}>
            Reservar diagnóstico
          </a>
        </nav>
      </div>
    </header>
  );
}
