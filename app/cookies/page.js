import LegalPage from '../../components/LegalPage';
import CookieSettingsButton from '../../components/CookieSettingsButton';

export const metadata = { title: 'Cookies', robots: { index: false }, alternates: { canonical: '/cookies' } };

export default function Cookies() {
  return (
    <LegalPage title="Política de cookies" updated="noviembre de 2026">
      <p>
        Una cookie es un pequeño archivo que una web guarda en tu navegador. Esta web solo usa cookies de analítica, y únicamente
        si las aceptas en el aviso que aparece en tu primera visita.
      </p>

      <h2>Qué guardamos</h2>
      <div className="table-scroll">
        <table className="legal-table">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Proveedor</th>
              <th scope="col">Para qué sirve</th>
              <th scope="col">Duración</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>cookie_consent</td>
              <td>XTech (almacenamiento local)</td>
              <td>Recordar si has aceptado o rechazado las cookies. Es técnico y no necesita consentimiento.</td>
              <td>Hasta que borres los datos del navegador</td>
            </tr>
            <tr>
              <td>_ga, _ga_*</td>
              <td>Google Analytics</td>
              <td>Contar visitas y saber qué secciones se leen. Solo si las aceptas.</td>
              <td>2 años</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Cambiar tu decisión</h2>
      <p>
        Puedes aceptar o rechazar las cookies en cualquier momento. Si las rechazas después de haberlas aceptado, borramos las
        cookies de Google Analytics de tu navegador.
      </p>
      <p>
        <CookieSettingsButton className="btn btn-outline" />
      </p>
      <p>
        Google trata estos datos según su propia política de privacidad. También puedes bloquear las cookies desde la
        configuración de tu navegador.
      </p>
    </LegalPage>
  );
}
