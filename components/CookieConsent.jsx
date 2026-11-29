'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

// Google Analytics solo se carga DESPUÉS de que la persona pulse "Aceptar".
// Antes no se descarga ningún script de analítica ni se instala ninguna cookie de terceros.
const GA_ID = 'G-TW1QF26NPD';
const KEY = 'cookie_consent';

function readConsent() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function deleteAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name.startsWith('_ga') || name === '_gid' || name === '_gat') {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
      });
    }
  });
}

export default function CookieConsent() {
  const [consent, setConsent] = useState(null); // null = sin decidir, 'accepted' | 'rejected'
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    setConsent(saved);
    setOpen(!saved);
    const reopen = () => setOpen(true);
    window.addEventListener('open-cookie-settings', reopen);
    return () => window.removeEventListener('open-cookie-settings', reopen);
  }, []);

  const decide = (value) => {
    const wasAccepted = consent === 'accepted';
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* sin almacenamiento: la decisión vale solo para esta visita */
    }
    setConsent(value);
    setOpen(false);
    if (value === 'rejected' && wasAccepted) {
      deleteAnalyticsCookies();
      window.location.reload(); // descarga el script de Analytics que ya estaba en memoria
    }
  };

  return (
    <>
      {consent === 'accepted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      {open && (
        <div className="cookie-panel" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-text">
          <p id="cookie-title" className="cookie-title">Cookies</p>
          <p id="cookie-text">
            Usamos cookies de Google Analytics para saber cuántas personas visitan la web y qué secciones leen. Solo se activan si las aceptas.{' '}
            <a href="/cookies">Más información</a>
          </p>
          <div className="cookie-actions">
            <button type="button" className="btn btn-ghost" onClick={() => decide('rejected')}>
              Rechazar
            </button>
            <button type="button" className="btn btn-solid" onClick={() => decide('accepted')}>
              Aceptar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
