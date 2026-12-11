import LegalPage from '../../components/LegalPage';
import { empresa } from '../../lib/empresa';

export const metadata = { title: 'Aviso legal', robots: { index: false }, alternates: { canonical: '/aviso-legal' } };

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal" updated="noviembre de 2026">
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio
        Electrónico (LSSI-CE), estos son los datos del titular de esta web:
      </p>
      <dl className="legal-data">
        <dt>Titular</dt>
        <dd>{empresa.titular}</dd>
        <dt>NIF</dt>
        <dd>{empresa.nif || 'Pendiente de completar'}</dd>
        <dt>Domicilio</dt>
        <dd>{empresa.domicilio}</dd>
        <dt>Email</dt>
        <dd><a href={`mailto:${empresa.email}`}>{empresa.email}</a></dd>
      </dl>

      <h2>Uso de la web</h2>
      <p>
        Esta web informa sobre los servicios y productos de software de XTech Consultant. Quien la visita se compromete a usarla
        de forma lícita y a no dañar su funcionamiento.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, el diseño, el código y las marcas de esta web, incluidos los nombres Stayra OS, 4Stancias, ClinicNova y
        GastroNova, pertenecen a XTech Consultant o a sus licenciantes. No se pueden reproducir ni distribuir sin permiso por
        escrito.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Procuramos que la información de esta web sea correcta y esté actualizada, pero no garantizamos que no contenga errores.
        Los enlaces a webs de terceros se ofrecen solo como referencia; no controlamos su contenido.
      </p>

      <h2>Legislación aplicable</h2>
      <p>Esta web se rige por la legislación española.</p>
    </LegalPage>
  );
}
