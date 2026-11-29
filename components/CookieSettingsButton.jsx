'use client';

export default function CookieSettingsButton({ className = 'link-button', children = 'Configurar cookies' }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}>
      {children}
    </button>
  );
}
