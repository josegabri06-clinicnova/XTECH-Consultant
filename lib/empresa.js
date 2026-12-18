// Datos identificativos de la empresa. Se usan en el aviso legal, la privacidad y el pie.
// El artículo 10 de la LSSI exige publicar el nombre y el NIF reales de quien presta el servicio.
// XTech Consultant es una marca: de momento los titulares son los dos socios como autónomos.
// Si se constituye una sociedad, cambia `titulares` por la razón social y su CIF.
export const empresa = {
  marca: 'XTech Consultant',
  titulares: [
    { nombre: 'José Gabriel Carrillo Martínez', nif: '48693142A' },
    { nombre: 'Florentino García Martínez', nif: '77378653Y' },
  ],
  // Dirección profesional (oficina virtual o coworking) declarada en Hacienda. Vacía = no se muestra.
  // No poner la vivienda particular de los socios.
  domicilio: '',
  email: 'xtechconsultantit@gmail.com',
  // Teléfono de la empresa: `telefono` en formato internacional (enlaces tel: y datos
  // estructurados) y `telefonoVisible` como se lee en la web.
  telefono: '+34636961103',
  telefonoVisible: '636 96 11 03',
  web: 'https://www.xtechconsultant.com',
  instagram: 'https://www.instagram.com/xtechconsultantit/',
  // Cofundadores (mismo cargo). Se publican en /empresa y en los datos estructurados.
  fundadores: [
    { id: 'jose-gabriel', nombre: 'José Gabriel Carrillo Martínez', cargo: 'Cofundador' },
    { id: 'florentino', nombre: 'Florentino García Martínez', cargo: 'Cofundador' },
  ],
};
