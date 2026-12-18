import CookieSettingsButton from './CookieSettingsButton';
import { empresa } from '../lib/empresa';
import { whatsappHref } from './WhatsAppButton';
import { servicePages, sectorPages } from '../lib/landing';
import { guias } from '../lib/guias';

// Nombres cortos para el pie (el título completo está en cada página).
const guiaCorta = {
  'cuanto-cuesta-software-a-medida': 'Cuánto cuesta un software',
  'software-a-medida-o-estandar': 'A medida o estándar',
  'como-elegir-empresa-desarrollo-software': 'Cómo elegir proveedor',
  'que-automatizar-primero-pyme': 'Qué automatizar primero',
};
const sectorCorto = (h1) => h1.replace(/^Software (de gestión )?para /, '').replace(/^./, (c) => c.toUpperCase());

// Pie en tres franjas: marca y contacto, enlaces en columnas y una línea legal.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <a href="/" className="wordmark" aria-label="XTech Consultant, inicio">
            <img className="wm-symbol" src="/brand/xtech-symbol-ondark.svg" alt="" width="40" height="34" />
            <img className="wm-type" src="/brand/xtech-wordmark-light.svg" alt="" width="84" height="30" />
          </a>
          <p>Software a medida, automatización con IA e integraciones. En remoto para toda España.</p>
        </div>
        <ul className="footer-contact" aria-label="Contacto">
          <li><a href={`tel:${empresa.telefono}`}>{empresa.telefonoVisible}</a></li>
          <li><a href={whatsappHref} target="_blank" rel="noopener">WhatsApp</a></li>
          <li><a href={`mailto:${empresa.email}`}>{empresa.email}</a></li>
          <li><a href={empresa.instagram} rel="noopener" target="_blank">Instagram</a></li>
        </ul>
      </div>

      <div className="wrap footer-inner">
        <nav className="footer-col" aria-label="Servicios">
          <a className="footer-head" href="/servicios">Servicios</a>
          {servicePages.map((x) => (
            <a key={x.slug} href={`/servicios/${x.slug}`}>
              {x.service}
            </a>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Sectores">
          <a className="footer-head" href="/sectores">Sectores</a>
          {sectorPages.map((x) => (
            <a key={x.slug} href={`/sectores/${x.slug}`}>
              {sectorCorto(x.h1)} · {x.product}
            </a>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Guías">
          <a className="footer-head" href="/guias">Guías</a>
          {guias.map((g) => (
            <a key={g.slug} href={`/guias/${g.slug}`}>
              {guiaCorta[g.slug] || g.h1}
            </a>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Empresa">
          <a className="footer-head" href="/empresa">Empresa</a>
          <a href="/empresa">Sobre XTech</a>
          <a href="/#proyectos">Proyectos</a>
          <a href="/#contacto">Reservar diagnóstico</a>
        </nav>
      </div>

      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {empresa.marca}</p>
        <nav aria-label="Legal">
          <a href="/aviso-legal">Aviso legal</a>
          <a href="/privacidad">Privacidad</a>
          <a href="/cookies">Cookies</a>
          <CookieSettingsButton />
        </nav>
      </div>
    </footer>
  );
}
