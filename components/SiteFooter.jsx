import CookieSettingsButton from './CookieSettingsButton';
import { empresa } from '../lib/empresa';
import { whatsappHref } from './WhatsAppButton';
import { servicePages, sectorPages } from '../lib/landing';
import { guias } from '../lib/guias';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img className="footer-logo" src="/brand/xtech-logo-light.svg" alt="XTech Consultant" width="150" height="192" />
          <p>Consultora tecnológica: software a medida, automatización con IA e integraciones.<br />En remoto para toda España.</p>
        </div>
        <nav className="footer-col" aria-label="Servicios">
          <p className="footer-head">Servicios</p>
          {servicePages.map((x) => (
            <a key={x.slug} href={`/servicios/${x.slug}`}>
              {x.service}
            </a>
          ))}
          <a href="/servicios">Todos los servicios</a>
        </nav>
        <nav className="footer-col" aria-label="Sectores">
          <p className="footer-head">Sectores</p>
          {sectorPages.map((x) => (
            <a key={x.slug} href={`/sectores/${x.slug}`}>
              {x.h1}
            </a>
          ))}
          <a href="/sectores">Todos los sectores</a>
        </nav>
        <nav className="footer-col" aria-label="Guías">
          <p className="footer-head">Guías</p>
          {guias.map((g) => (
            <a key={g.slug} href={`/guias/${g.slug}`}>
              {g.h1}
            </a>
          ))}
          <a href="/guias">Todas las guías</a>
        </nav>
        <div className="footer-col">
          <p className="footer-head">Empresa</p>
          <a href="/empresa">Sobre XTech</a>
          <a href={`tel:${empresa.telefono}`}>{empresa.telefonoVisible}</a>
          <a href={whatsappHref} target="_blank" rel="noopener">WhatsApp</a>
          <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
          <a href={empresa.instagram} rel="noopener" target="_blank">Instagram</a>
          <a href="/aviso-legal">Aviso legal</a>
          <a href="/privacidad">Privacidad</a>
          <a href="/cookies">Cookies</a>
          <CookieSettingsButton />
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {empresa.marca}</p>
      </div>
    </footer>
  );
}
