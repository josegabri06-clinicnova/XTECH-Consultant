import CookieSettingsButton from './CookieSettingsButton';
import { empresa } from '../lib/empresa';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <p className="footer-name">XTech Consultant</p>
          <p>Software a medida y automatización.<br />Murcia, España.</p>
        </div>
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
