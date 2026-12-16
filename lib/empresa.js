// Datos identificativos de la empresa. Se usan en el aviso legal, la privacidad y el pie.
// IMPORTANTE: el artículo 10 de la LSSI exige publicar el nombre o razón social y el NIF reales.
// Completa `titular` y `nif` antes de publicar. Si la SL aún no está constituida, el titular
// es la persona física que presta el servicio (nombre y apellidos + su NIF).
export const empresa = {
  marca: 'XTech Consultant',
  titular: 'XTech Consultant SL (en constitución)', // TODO: confirmar razón social o nombre del titular
  nif: '', // TODO: NIF/CIF real. No publicar con este campo vacío.
  domicilio: 'Plaza Circular, 30008 Murcia, España',
  email: 'xtechconsultantit@gmail.com',
  web: 'https://www.xtechconsultant.com',
  instagram: 'https://www.instagram.com/xtechconsultantit/',
  // Cofundadores (mismo cargo). Se publican en /empresa y en los datos estructurados.
  fundadores: [
    { id: 'jose-gabriel', nombre: 'José Gabriel Carrillo Martínez', cargo: 'Cofundador' },
    { id: 'florentino', nombre: 'Florentino García Martínez', cargo: 'Cofundador' },
  ],
};
