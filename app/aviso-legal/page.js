import LegalPage from '../../components/LegalPage';
import { empresa } from '../../lib/empresa';

export const metadata = { title: 'Aviso legal', robots: { index: false }, alternates: { canonical: '/aviso-legal' } };

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal" updated="diciembre de 2026">
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio
        Electrónico (LSSI-CE), estos son los datos de los titulares de esta web. XTech Consultant es la marca con la que prestan sus servicios como profesionales autónomos:
      </p>
      <dl className="legal-data">
        {empresa.titulares.map((t) => (
          <div key={t.nif} style={{ display: 'contents' }}>
            <dt>Titular</dt>
            <dd>
              {t.nombre} · NIF {t.nif}
            </dd>
          </div>
        ))}
        <dt>Marca comercial</dt>
        <dd>{empresa.marca}</dd>
        {empresa.domicilio && (
          <>
            <dt>Domicilio</dt>
            <dd>{empresa.domicilio}</dd>
          </>
        )}
        <dt>Teléfono</dt>
        <dd><a href={`tel:${empresa.telefono}`}>{empresa.telefonoVisible}</a></dd>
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
        GastroNova, pertenecen a los titulares de XTech Consultant o a sus licenciantes. No se pueden reproducir ni distribuir sin permiso por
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
