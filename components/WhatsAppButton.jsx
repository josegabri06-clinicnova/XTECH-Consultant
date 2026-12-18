import { empresa } from '../lib/empresa';

// Botón flotante para escribir por WhatsApp (abajo a la derecha, en todas las páginas).
// Queda por debajo del aviso de cookies mientras este está abierto.
export const whatsappHref = `https://wa.me/${empresa.telefono.replace(/\D/g, '')}?text=${encodeURIComponent(
  'Hola, os escribo desde la web de XTech Consultant.'
)}`;

export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={whatsappHref} target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 3C7 3 3 6.8 3 11.5c0 2.2.9 4.2 2.4 5.7L4.6 21l4-1.5c1 .4 2.2.6 3.4.6 5 0 9-3.8 9-8.6S17 3 12 3Zm-3.5 7.2c0-.6.5-1 1-1s1 .4 1 1-.5 1-1 1-1-.5-1-1Zm3.5 0c0-.6.5-1 1-1s1 .4 1 1-.5 1-1 1-1-.5-1-1Zm3.5 0c0-.6.5-1 1-1s1 .4 1 1-.5 1-1 1-1-.5-1-1Z"
        />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
