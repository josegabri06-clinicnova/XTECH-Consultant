import CookieSettingsButton from './CookieSettingsButton';
import { empresa } from '../lib/empresa';
import { servicePages, sectorPages } from '../lib/landing';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img className="footer-logo" src="/brand/xtech-logo-light.svg" alt="XTech Consultant" width="150" height="192" />
          <p>Consultora tecnológica en Murcia: software a medida, automatización con IA e integraciones.<br />Murcia, España · Remoto en toda España.</p>
        </div>
        <nav className="footer-col" aria-label="Servicios">
          <p className="footer-head">Servicios</p>
          {servicePages.map((x) => (
            <a key={x.slug} href={`/servicios/${x.slug}`}>
              {x.service}
            </a>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Sectores">
          <p className="footer-head">Sectores</p>
          {sectorPages.map((x) => (
            <a key={x.slug} href={`/sectores/${x.slug}`}>
              {x.h1}
            </a>
          ))}
        </nav>
        <div className="footer-col">
          <p className="footer-head">Contacto</p>
          <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
          <a href={empresa.instagram} rel="noopener" target="_blank">Instagram</a>
        </div>
        <div className="footer-col">
          <p className="footer-head">Legal</p>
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
