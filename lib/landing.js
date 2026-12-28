// Páginas de servicio y de sector. Cada una responde a una búsqueda concreta
// ("software a medida", "software para clínicas"...) con texto propio,
// preguntas frecuentes y enlaces a los proyectos reales.
// Regla: nada de cifras, clientes ni resultados que no se puedan demostrar.
// El texto largo (secciones, más preguntas, guías relacionadas) está en landing-extra.js.

import { serviceExtra, sectorExtra } from './landing-extra';

export const servicePages = [
  {
    slug: 'automatizacion-ia',
    service: 'Automatización e IA',
    title: 'Automatización de procesos e IA para empresas en España',
    h1: 'Automatización e inteligencia artificial para empresas',
    description:
      'Automatizamos facturas, citas, correos y mensajes de WhatsApp con IA para pymes de toda España, en remoto. Conectamos tus programas sin cambiarlos.',
    lede:
      'Si en tu empresa alguien copia datos de un correo a un programa, contesta siempre las mismas preguntas o confirma citas por teléfono, eso se puede automatizar. Conectamos el correo, WhatsApp y tus programas de gestión para que esas tareas se hagan solas y tu equipo solo revise.',
    includes: [
      { t: 'Facturas y documentos', d: 'Una factura que llega por email se lee con IA, se clasifica y queda preparada para revisar en tu programa de contabilidad, como Holded o A3.' },
      { t: 'Bots de WhatsApp', d: 'Reservas, citas y preguntas frecuentes atendidas en el número de tu negocio, con la posibilidad de que una persona intervenga en cualquier momento.' },
      { t: 'Recordatorios y confirmaciones', d: 'Mensajes automáticos para confirmar, cambiar o cancelar citas sin llamar a nadie.' },
      { t: 'Flujos entre programas', d: 'Lo que entra en un sistema aparece en el otro: formularios, CRM, hojas de cálculo, calendarios y facturación.' },
      { t: 'Asistentes de IA internos', d: 'Un asistente que responde sobre los datos de tu negocio (ventas, reservas, stock) en lenguaje natural.' },
    ],
    fit: [
      'Pierdes más de cinco horas a la semana en tareas repetitivas.',
      'Tus datos están repartidos entre varios programas que no se hablan.',
      'Atendéis por WhatsApp o teléfono preguntas que siempre son las mismas.',
    ],
    projects: ['clinicnova', 'stayra'],
    faq: [
      { q: '¿Qué procesos de una empresa se pueden automatizar?', a: 'Casi cualquier tarea repetitiva con reglas claras: registrar facturas, confirmar citas, responder preguntas frecuentes, pasar datos entre programas, generar informes o avisar al equipo cuando ocurre algo. En la primera llamada revisamos cuáles compensan en tu caso.' },
      { q: '¿Tengo que cambiar los programas que ya uso?', a: 'No. Trabajamos con lo que ya tienes y lo conectamos mediante sus APIs o integraciones. Solo proponemos cambiar una herramienta si de verdad te ahorra trabajo.' },
      { q: '¿Cuánto cuesta automatizar un proceso?', a: 'La mayoría de proyectos arrancan desde 2.000 €, con presupuesto cerrado antes de empezar.' },
      { q: '¿Cuánto se tarda?', a: 'La mayoría de automatizaciones están funcionando en dos a cuatro semanas.' },
    ],
  },
  {
    slug: 'analitica-power-bi',
    service: 'Analítica y Power BI',
    title: 'Cuadros de mando y Power BI para pymes',
    h1: 'Analítica de datos y cuadros de mando con Power BI',
    description:
      'Unimos ventas, costes y operaciones en un cuadro de mando con Power BI y Python. Para pymes de toda España que aún deciden con hojas de cálculo.',
    lede:
      'Cuando cada departamento tiene su Excel, nadie sabe con certeza cuánto se gana por cliente o qué canal funciona mejor. Unificamos tus fuentes de datos y montamos un cuadro de mando que se actualiza solo.',
    includes: [
      { t: 'Unificación de datos', d: 'Extraemos y limpiamos datos de tu programa de gestión, tienda online, CRM, publicidad y hojas de cálculo con procesos ETL en Python.' },
      { t: 'Cuadros de mando en Power BI', d: 'Ventas, márgenes, costes y operaciones en un mismo panel, con filtros por fecha, cliente o producto.' },
      { t: 'Indicadores que importan', d: 'Por ejemplo, cruzar la inversión en marketing con las ventas para saber cuánto cuesta captar un cliente.' },
      { t: 'Actualización automática', d: 'Los datos se refrescan solos; nadie tiene que preparar el informe cada lunes.' },
    ],
    fit: [
      'Preparar el informe mensual os lleva días.',
      'Cada persona tiene una cifra distinta de ventas o márgenes.',
      'Quieres saber qué productos, clientes o canales son rentables.',
    ],
    projects: ['stayra'],
    faq: [
      { q: '¿Necesito licencias de Power BI?', a: 'Depende de cuántas personas vayan a consultar el panel y de cómo se comparta. Te lo explicamos en la propuesta, con el coste incluido.' },
      { q: '¿Se puede conectar con mi programa de gestión?', a: 'En la mayoría de casos sí, mediante su API, una exportación programada o la base de datos. Lo comprobamos antes de cerrar el presupuesto.' },
      { q: '¿Y si mis datos están desordenados?', a: 'Es lo normal. Parte del trabajo es limpiarlos y unificarlos para que las cifras cuadren.' },
    ],
  },
  {
    slug: 'software-a-medida',
    service: 'Software a medida',
    title: 'Desarrollo de software a medida para empresas en España',
    h1: 'Desarrollo de software a medida para empresas',
    description:
      'Programamos aplicaciones web, portales de cliente y herramientas internas a medida para empresas de toda España: diseño, base de datos, pagos, soporte y mantenimiento.',
    lede:
      'Cuando ningún programa del mercado encaja con cómo trabaja tu negocio, lo construimos. Diseñamos la interfaz y desarrollamos la aplicación completa, desde la base de datos hasta los cobros, y la mantenemos después del lanzamiento.',
    includes: [
      { t: 'Aplicaciones web y paneles', d: 'Herramientas internas para tu equipo, con permisos por puesto, que funcionan en ordenador, tablet y móvil.' },
      { t: 'Portales de cliente y webs con gestión', d: 'Webs públicas con su panel de administración, reservas, formularios y contenidos que editas tú.' },
      { t: 'Pagos e integraciones', d: 'Cobros con tarjeta, conexiones con calendarios, WhatsApp, channel managers y otros programas.' },
      { t: 'Diseño de interfaz', d: 'Pantallas pensadas para quien las usa a diario, sin manuales.' },
      { t: 'Soporte y mantenimiento', d: 'El soporte tras el lanzamiento está incluido y hay planes mensuales si necesitas un socio técnico permanente.' },
    ],
    fit: [
      'Tu negocio funciona con hojas de cálculo que ya se han quedado cortas.',
      'Los programas estándar te obligan a trabajar como ellos quieren.',
      'Quieres un producto digital propio para vender o dar servicio a tus clientes.',
    ],
    projects: ['stayra', 'clinicnova', 'gastronova', '4stancias'],
    faq: [
      { q: '¿Cuánto cuesta un software a medida?', a: 'Depende del alcance. Los proyectos arrancan desde 2.000 € y siempre te damos un presupuesto cerrado por escrito antes de empezar.' },
      { q: '¿Cuánto se tarda en desarrollar?', a: 'Los proyectos grandes se entregan por fases. Cada dos semanas ves el software funcionando en una demo, así que no esperas meses para ver avances.' },
      { q: '¿El código es mío?', a: 'Lo acordamos en la propuesta. Lo habitual en un desarrollo a medida es que el software sea del cliente.' },
      { q: '¿Con qué tecnologías trabajáis?', a: 'Sobre todo aplicaciones web modernas con Next.js y React, bases de datos como Supabase (PostgreSQL), y las APIs de las herramientas que ya usas.' },
    ],
  },
  {
    slug: 'crm-integraciones',
    service: 'CRM e integraciones',
    title: 'CRM e integraciones entre programas para empresas',
    h1: 'CRM e integraciones entre tus programas',
    description:
      'Implantamos y conectamos CRM como HubSpot o Salesforce con el resto de tu negocio mediante APIs. Migración de datos sin duplicados ni traspasos a mano.',
    lede:
      'Si ventas, atención al cliente y administración tienen cada uno su lista de clientes, se pierden oportunidades y se duplica trabajo. Migramos tus datos a un CRM y lo conectamos con el resto de herramientas.',
    includes: [
      { t: 'Implantación de CRM', d: 'Configuramos HubSpot, Salesforce u otro CRM según cómo vende tu empresa.' },
      { t: 'Migración de datos', d: 'Pasamos tus clientes, contactos e históricos sin duplicados.' },
      { t: 'Integraciones por API', d: 'El CRM se habla con tu web, tu facturación, tu correo y tus formularios.' },
      { t: 'Historial compartido', d: 'Todo el equipo ve lo mismo de cada cliente: llamadas, presupuestos, pedidos e incidencias.' },
    ],
    fit: [
      'Los contactos de la web se pierden o se copian a mano.',
      'No sabes en qué punto está cada presupuesto.',
      'Tienes datos de clientes repetidos en varios programas.',
    ],
    projects: ['4stancias'],
    faq: [
      { q: '¿Qué CRM me conviene?', a: 'Depende del tamaño del equipo y de cómo vendéis. Si ya tenéis uno, normalmente compensa conectarlo bien antes que cambiarlo.' },
      { q: '¿Se pueden conectar programas que no tienen integración oficial?', a: 'Si tienen API o permiten exportar datos, casi siempre. Lo comprobamos en la primera llamada.' },
    ],
  },
  {
    slug: 'consultoria-cto-externo',
    service: 'Consultoría y CTO externo',
    title: 'Consultoría tecnológica y CTO externo para pymes',
    h1: 'Consultoría tecnológica y CTO externo',
    description:
      'Dirección técnica para pymes sin CTO: auditoría de código, arquitectura y costes de nube, y una hoja de ruta para decidir qué construir primero.',
    lede:
      'Tomar decisiones técnicas sin alguien de confianza que las revise sale caro. Hacemos de dirección técnica externa: auditamos lo que tienes, priorizamos y trazamos una hoja de ruta que tu equipo o tus proveedores puedan seguir.',
    includes: [
      { t: 'Auditoría técnica', d: 'Revisión de código, arquitectura, seguridad básica y costes de nube.' },
      { t: 'Hoja de ruta', d: 'Qué construir, en qué orden y con qué presupuesto, en un documento que se entiende sin ser técnico.' },
      { t: 'Revisión de proveedores', d: 'Te ayudamos a valorar presupuestos y entregas de otros desarrolladores.' },
      { t: 'Acompañamiento mensual', d: 'Un socio técnico que participa en las decisiones del día a día.' },
    ],
    fit: [
      'Tienes un software que nadie de tu equipo entiende del todo.',
      'Vas a invertir en tecnología y quieres una segunda opinión.',
      'Tus costes de servidores o licencias no paran de crecer.',
    ],
    projects: ['stayra'],
    faq: [
      { q: '¿Qué es un CTO externo?', a: 'Una persona o equipo que asume la dirección técnica de tu empresa a tiempo parcial: decide la tecnología, prioriza el trabajo y revisa lo que se construye, sin que tengas que contratar a alguien a jornada completa.' },
      { q: '¿Trabajáis con mi equipo o proveedor actual?', a: 'Sí. Podemos revisar y coordinar el trabajo de tu equipo o de otros proveedores.' },
    ],
  },
];

export const sectorPages = [
  {
    slug: 'clinicas',
    title: 'Software para clínicas: agenda, recordatorios por WhatsApp y cobros',
    h1: 'Software para clínicas',
    product: 'ClinicNova',
    project: 'clinicnova',
    description:
      'ClinicNova: agenda por profesional, citas y recordatorios por WhatsApp y cobros con tarjeta para clínicas. Desarrollado por XTech Consultant.',
    lede:
      'Las clínicas pierden horas confirmando citas por teléfono y recolocando huecos cuando alguien no viene. ClinicNova es el software de XTech para clínicas: los pacientes piden, confirman o cambian su cita por WhatsApp y la agenda se actualiza sola.',
    problems: [
      'Llamadas para confirmar las citas del día siguiente.',
      'Huecos vacíos por pacientes que no avisan.',
      'Agendas en papel o en varios programas a la vez.',
      'Cobros y facturas que se apuntan a mano.',
    ],
    faq: [
      { q: '¿Qué hace ClinicNova?', a: 'Gestiona la agenda de cada profesional, atiende a los pacientes por WhatsApp para pedir, confirmar o cambiar citas, envía recordatorios automáticos y permite cobrar con tarjeta.' },
      { q: '¿Para qué tipo de clínicas sirve?', a: 'Para clínicas con agenda por citas: dentales, de fisioterapia, de estética, de psicología o consultas médicas.' },
      { q: '¿Se adapta a mi clínica?', a: 'Sí. Lo instalamos y lo ajustamos a vuestros horarios, servicios y forma de trabajar.' },
    ],
  },
  {
    slug: 'restaurantes',
    title: 'Software para restaurantes: reservas por WhatsApp y gestión de sala',
    h1: 'Software para restaurantes',
    product: 'GastroNova',
    project: 'gastronova',
    description:
      'GastroNova: reservas por WhatsApp en el número de tu restaurante, confirmación de llegadas, mesas y terrazas, turnos y alérgenos. Sin comisiones por comensal.',
    lede:
      'Las reservas por teléfono y por WhatsApp se pierden entre servicio y servicio, y las plataformas de reservas cobran por cada comensal. GastroNova es el software de XTech para restaurantes: atiende las reservas en el WhatsApp de tu propio restaurante y organiza la sala.',
    modules: [
      { t: 'Reservas por WhatsApp', d: 'Los clientes reservan escribiendo al número oficial de tu restaurante. Un asistente responde y una persona puede intervenir en el chat cuando quiera.' },
      { t: 'Confirmación de llegadas', d: 'Recordatorio automático de la mesa y registro de la llegada de cada reserva.' },
      { t: 'Sala, zonas y terrazas', d: 'Organización de mesas por zonas, con vista de la sala en planta y en perspectiva.' },
      { t: 'Turnos de comida y cena', d: 'Capacidad y horarios por turno.' },
      { t: 'Alérgenos y preferencias', d: 'Cada comensal con sus alergias y preferencias a la vista del equipo.' },
      { t: 'Gestión del local', d: 'Productos, proveedores, albaranes, ventas, caja, equipo y horarios en el mismo sistema.' },
    ],
    problems: [
      'Reservas que llegan por teléfono, WhatsApp e Instagram y se apuntan a mano.',
      'Mesas vacías por clientes que no se presentan.',
      'Comisiones por comensal en plataformas de reservas.',
      'Alergias que se comunican de palabra entre sala y cocina.',
    ],
    faq: [
      { q: '¿GastroNova cobra comisión por comensal?', a: 'No. Funciona con una tarifa fija de suscripción, sin comisiones por reserva.' },
      { q: '¿Los clientes son míos?', a: 'Sí. Reservan en el número de tu restaurante y sus datos quedan en tu base de datos, sin publicidad ni recomendaciones de otros restaurantes.' },
      { q: '¿Funciona en tablet?', a: 'Sí, está pensado para usarse en escritorio y en tablet.' },
    ],
  },
  {
    slug: 'hoteles',
    title: 'Software de gestión hotelera (PMS) con reservas multicanal',
    h1: 'Software de gestión para hoteles',
    product: 'Stayra OS',
    project: 'stayra',
    description:
      'Stayra OS: PMS para hoteles con Booking, Expedia, Airbnb, Vrbo y venta directa en un calendario, recepción, limpieza, caja, nóminas y asistente de IA.',
    lede:
      'Un hotel que vende en varios canales vive pendiente del overbooking y coordina a su equipo con hojas de cálculo y mensajes. Stayra OS es el sistema de gestión hotelera de XTech: reservas de todos los canales, equipos, caja y huéspedes en un solo panel. Funciona a diario en un hotel en México.',
    problems: [
      'Reservas de Booking, Expedia y Airbnb que se pasan a mano.',
      'Limpieza y mantenimiento coordinados por WhatsApp.',
      'Caja, gastos y nóminas en hojas de cálculo.',
      'Datos de huéspedes y justificantes de pago por correo.',
    ],
    faq: [
      { q: '¿Qué es Stayra OS?', a: 'Un sistema de gestión hotelera (PMS) que reúne las reservas de todos los canales, la recepción, la limpieza, el mantenimiento, la caja, las nóminas y la información de los huéspedes, con un asistente de IA que responde sobre el negocio.' },
      { q: '¿Con qué canales se sincroniza?', a: 'Booking, Expedia, Airbnb, Vrbo y la venta directa, a través del channel manager Beds24.' },
      { q: '¿Está en uso?', a: 'Sí, funciona a diario en un hotel en México. Estamos preparando la versión para más hoteles.' },
    ],
  },
];

// Une el texto largo de landing-extra.js con cada página.
function withExtra(pages, extra) {
  return pages.map((p) => {
    const x = extra[p.slug] || {};
    return { ...p, ...x, faq: [...(p.faq || []), ...(x.faq || [])] };
  });
}
servicePages.splice(0, servicePages.length, ...withExtra(servicePages, serviceExtra));
sectorPages.splice(0, sectorPages.length, ...withExtra(sectorPages, sectorExtra));

export const serviceSlugByTitle = Object.fromEntries(servicePages.map((s) => [s.service, s.slug]));
