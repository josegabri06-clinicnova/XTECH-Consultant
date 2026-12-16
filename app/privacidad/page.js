import LegalPage from '../../components/LegalPage';
import { empresa } from '../../lib/empresa';

export const metadata = { title: 'Privacidad', robots: { index: false }, alternates: { canonical: '/privacidad' } };

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad" updated="diciembre de 2026">
      <p>
        Aquí explicamos qué datos personales recogemos en esta web, para qué los usamos y qué derechos tienes, según el
        Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
      </p>

      <h2>Quién es el responsable</h2>
      <p>
        Son corresponsables del tratamiento{' '}
        {empresa.titulares.map((t) => `${t.nombre} (NIF ${t.nif})`).join(' y ')}, que prestan sus servicios como
        autónomos bajo la marca {empresa.marca}{empresa.domicilio ? `, con domicilio en ${empresa.domicilio}` : ''}. Puedes contactar con nosotros en{' '}
        <a href={`mailto:${empresa.email}`}>{empresa.email}</a>.
      </p>

      <h2>Qué datos recogemos</h2>
      <ul>
        <li>
          Al reservar una llamada: nombre, email, nombre de tu empresa, la descripción que nos escribas y, si quieres darla, la
          facturación aproximada de la empresa.
        </li>
        <li>Al escribirnos por email: los datos que incluyas en el mensaje.</li>
        <li>Si aceptas las cookies analíticas: datos de navegación anónimos o seudonimizados (ver la política de cookies).</li>
      </ul>

      <h2>Para qué los usamos y con qué base legal</h2>
      <ul>
        <li>
          Organizar la llamada de diagnóstico, responderte y, si lo pides, prepararte una propuesta. La base legal es la aplicación
          de medidas precontractuales a petición tuya (artículo 6.1.b del RGPD).
        </li>
        <li>Medir el uso de la web con Google Analytics, solo si lo aceptas (artículo 6.1.a del RGPD).</li>
      </ul>
      <p>No enviamos publicidad por email a quien no la ha pedido ni tomamos decisiones automatizadas sobre ti.</p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>
        Si llegamos a trabajar juntos, durante la relación comercial y los plazos que exija la ley. Si no, borramos tus datos como
        máximo 12 meses después de nuestro último contacto.
      </p>

      <h2>Quién más puede acceder a ellos</h2>
      <p>
        No vendemos ni cedemos tus datos. Para prestar el servicio usamos proveedores que los tratan por cuenta nuestra y con
        contrato de encargo: Vercel (alojamiento de la web), Supabase (base de datos) y Google
        (correo, calendario y, si lo aceptas, analítica). Algunos están en Estados Unidos; en esos casos la transferencia se ampara
        en el Marco de Privacidad de Datos UE-EE. UU. o en cláusulas contractuales tipo aprobadas por la Comisión Europea.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus datos, y retirar
        tu consentimiento en cualquier momento, escribiendo a <a href={`mailto:${empresa.email}`}>{empresa.email}</a>. Si crees
        que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" rel="noopener" target="_blank">aepd.es</a>).
      </p>
    </LegalPage>
  );
}
