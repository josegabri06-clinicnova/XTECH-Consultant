// Contenido de la web. Recupera los textos de la versión anterior que gustaban, sin los
// testimonios, las métricas sin respaldo ni los proyectos que ya no existen (KontAI).

export const hero = {
  kicker: 'Software a medida para empresas de toda España',
  titleLines: ['Software a medida', 'para tu negocio.'],
  lede: 'Somos una consultora tecnológica: desarrollamos el software que tu empresa necesita, automatizamos tareas con IA y conectamos tus herramientas.',
  meta: 'Videollamada gratuita de 60 minutos, sin compromiso.',
};

// TODO revisar antes de publicar: que cada servicio y cada herramienta citada sea algo que hacéis de verdad.
export const services = [
  {
    title: 'Automatización e IA',
    lead: 'Facturas, citas y correos que se tramitan solos.',
    text: 'Conectamos correo, WhatsApp y tus programas de gestión. Por ejemplo, una factura recibida por email se lee, se clasifica y queda preparada para revisar en Holded o A3.',
  },
  {
    title: 'Analítica y Power BI',
    lead: 'Ventas, costes y operaciones en un mismo cuadro de mando.',
    text: 'Unificamos las fuentes con Python y procesos ETL. Así puedes cruzar inversión en marketing con ventas y saber cuánto cuesta captar un cliente.',
  },
  {
    title: 'Software a medida',
    lead: 'Aplicaciones, portales de cliente y herramientas internas.',
    text: 'Diseñamos la interfaz y desarrollamos la aplicación completa, desde la base de datos hasta los cobros. ClinicNova reúne agenda, confirmaciones y pagos en un solo flujo.',
  },
  {
    title: 'CRM e integraciones',
    lead: 'Un historial de cliente compartido entre tus equipos.',
    text: 'Migramos datos y conectamos HubSpot o Salesforce con el resto del negocio mediante APIs, para evitar registros duplicados y traspasos manuales.',
  },
  {
    title: 'Consultoría y CTO externo',
    lead: 'Dirección técnica para decidir qué construir primero.',
    text: 'Auditamos código, arquitectura y costes de nube. Priorizamos inversiones y trazamos una hoja de ruta que tu equipo pueda seguir.',
  },
];

// Proyectos. Todo lo que se describe aquí está comprobado en el código de cada producto
// (Stayra OS, ClinicNova) o en la web publicada (4 Stancias). Sin cifras de resultados.
export const projects = [
  {
    id: 'stayra',
    slug: 'stayra-os',
    name: 'Stayra OS',
    tag: 'Hotelería',
    kind: 'Producto propio',
    status: 'En uso en un hotel en México. Preparando la versión para más hoteles.',
    scene: 'hotel',
    subtitle:
      'El sistema operativo de un hotel: reservas de todos los canales, equipos, caja, nóminas y huéspedes en un solo panel, con un asistente de IA que responde sobre el negocio.',
    problem: {
      title: 'Un hotel con varios canales de venta vive con miedo al overbooking.',
      text: 'Booking, Expedia, Airbnb y la venta directa se gestionaban por separado, y la limpieza, el mantenimiento, la caja y las nóminas se coordinaban con hojas de cálculo y mensajes. Cada cambio había que apuntarlo a mano en varios sitios.',
    },
    solution: {
      title: 'Todo el hotel en un sistema propio, sincronizado con los canales.',
      text: 'Las reservas entran solas a través de Beds24 en un único calendario. Cada puesto trabaja con su vista y su PIN, la caja se lleva por sobres con acceso solo para dirección, y los huéspedes completan sus datos y envían el justificante de pago desde el móvil.',
    },
    steps: [
      { title: 'Reserva en cualquier canal', text: 'Booking, Expedia, Airbnb, Vrbo o venta directa: la reserva aparece en el calendario sin teclearla.' },
      { title: 'Datos del huésped', text: 'El huésped completa sus datos y envía el justificante de su transferencia desde el móvil.' },
      { title: 'Cada equipo, lo suyo', text: 'Recepción, limpieza y mantenimiento ven sus tareas y el estado de cada habitación al momento.' },
      { title: 'Caja y finanzas', text: 'Ingresos y gastos ordenados por sobres, conciliados con Beds24 y protegidos para la dirección.' },
    ],
    modules: [
      { title: 'Reservas multicanal', text: 'Booking, Expedia, Airbnb, Vrbo y venta directa sincronizadas con Beds24 en un único calendario.' },
      { title: 'Tarifas por temporada', text: 'Rangos de precios por fechas que se envían a Beds24 desde el propio sistema.' },
      { title: 'Recepción', text: 'Entradas y salidas del día, estado de cada habitación y datos de los huéspedes.' },
      { title: 'Limpieza y mantenimiento', text: 'Estado de habitaciones, tareas y averías asignadas a cada puesto.' },
      { title: 'Inventario', text: 'Control de existencias y consumibles del hotel.' },
      { title: 'Equipo y nóminas', text: 'Fichas de empleados, nóminas y registro de actividad de cada trabajador.' },
      { title: 'Caja y finanzas', text: 'Libro de sobres mensuales, ingresos, gastos y conciliación de pagos con Beds24.' },
      { title: 'Analítica', text: 'Ingresos consolidados, beneficio neto mensual y tarifa media diaria (ADR).' },
      { title: 'Copiloto con IA', text: 'Responde en lenguaje natural. Con el PIN de dirección consulta finanzas; sin él, solo datos de recepción.' },
      { title: 'WhatsApp', text: 'Confirmaciones y mensajes con plantillas a los huéspedes.' },
      { title: 'Portal del huésped', text: 'Cotizaciones online, datos de los huéspedes y envío del justificante de pago.' },
      { title: 'Accesos por puesto', text: 'Dirección, recepción, limpieza y mantenimiento entran con su PIN y solo ven lo suyo.' },
    ],
    stack: ['Next.js', 'Supabase', 'Beds24', 'WhatsApp', 'OpenAI', 'Vercel'],
    link: null,
  },
  {
    id: 'clinicnova',
    slug: 'clinicnova',
    name: 'ClinicNova',
    tag: 'Salud',
    kind: 'Producto propio',
    status: 'Listo. Buscamos las primeras clínicas piloto.',
    scene: 'clinica',
    subtitle:
      'Gestión para clínicas privadas con un asistente de citas en WhatsApp: reservas a cualquier hora, agenda sincronizada y recuperación de citas canceladas. Pensado para clínicas dentales, estéticas y médicas.',
    problem: {
      title: 'Recepción pasa horas al teléfono y la agenda tiene huecos.',
      text: 'Los pacientes llaman fuera de horario, no contestan a las confirmaciones u olvidan la cita. Cada cancelación tardía deja un sillón vacío que nadie tiene tiempo de volver a ocupar.',
    },
    solution: {
      title: 'Un asistente que agenda, recuerda y recoloca huecos por WhatsApp.',
      text: 'El paciente escribe por WhatsApp y el asistente entiende el motivo, ofrece huecos reales y confirma la cita. Antes de la visita llega un recordatorio con botones, y si alguien cancela, el hueco se ofrece a pacientes con cita posterior para que la adelanten.',
    },
    steps: [
      { title: 'El paciente escribe', text: 'Por WhatsApp, a cualquier hora. El asistente responde al momento con huecos reales.' },
      { title: 'Cita confirmada', text: 'Queda en la agenda del profesional y el paciente puede añadirla a su calendario.' },
      { title: 'Recordatorio con botones', text: 'Confirmar, cancelar o cambiar la cita sin llamar a la clínica.' },
      { title: 'Huecos recuperados', text: 'Si alguien cancela, se ofrece el hueco a quien tiene cita más tarde.' },
    ],
    modules: [
      { title: 'Asistente de citas en WhatsApp', text: 'Con la API oficial de Meta: entiende el motivo, propone huecos reales y confirma la cita.' },
      { title: 'Formularios dentro del chat', text: 'WhatsApp Flows para pedir datos y reservar sin salir de la conversación, con la información cifrada.' },
      { title: 'Recordatorios interactivos', text: 'Mensajes automáticos antes de la cita con botones para confirmar, cancelar o cambiar.' },
      { title: 'Recuperación de huecos', text: 'Cuando alguien cancela, ofrece el hueco a otros pacientes para adelantar su cita.' },
      { title: 'Agenda por profesional', text: 'Doctores, especialidades y duración de cada tratamiento, sincronizada con Google Calendar.' },
      { title: 'Bandeja de WhatsApp', text: 'El equipo ve todas las conversaciones y puede tomar el relevo del asistente cuando hace falta.' },
      { title: 'Pacientes e historial', text: 'Fichas de pacientes con su historial clínico.' },
      { title: 'Cobros con tarjeta', text: 'Enlaces de pago seguros para cobrar la consulta.' },
      { title: 'Facturas e informes fiscales', text: 'Facturación de la clínica e informes para la gestoría.' },
      { title: 'Panel de la clínica', text: 'Estadísticas de citas y actividad, equipo y perfiles de acceso.' },
      { title: 'Modo kiosko', text: 'Vista para el profesional en consulta con la agenda del día.' },
      { title: 'Varias clínicas', text: 'Cada clínica con su configuración, su equipo y su número de WhatsApp.' },
    ],
    stack: ['Next.js', 'Supabase', 'WhatsApp Cloud API', 'WhatsApp Flows', 'Google Calendar', 'Stripe'],
    link: null,
  },
  {
    id: '4stancias',
    slug: '4stancias',
    name: '4 Stancias',
    tag: 'Alquiler flexible',
    kind: 'Proyecto para cliente',
    status: 'En producción en 4stancias.com.',
    scene: null,
    subtitle:
      'Web y panel de administración para 4 Stancias, una empresa de Murcia que alquila viviendas amuebladas de 1 a 11 meses a estudiantes, profesionales y nómadas digitales.',
    problem: {
      title: 'Explicar un modelo nuevo y llegar a perfiles muy distintos.',
      text: 'El alquiler flexible todavía es poco conocido. La web tenía que explicarlo con claridad, hablar a estudiantes, profesionales y personas en estancias temporales, y convertir las visitas en consultas.',
    },
    solution: {
      title: 'Una web propia que explica, muestra y convierte.',
      text: 'Construimos la web con el modelo explicado paso a paso, la ficha de cada alojamiento, preguntas frecuentes, reseñas de inquilinos y un formulario de contacto, junto con un panel de administración para el equipo de 4 Stancias.',
    },
    steps: [
      { title: 'Qué es Flex Living', text: 'El modelo explicado: contratos de 1 a 11 meses, todo incluido y una sola factura.' },
      { title: 'Para quién', text: 'Estudiantes, profesionales, estancias temporales y nómadas digitales.' },
      { title: 'Alojamientos', text: 'Cada vivienda con sus características y disponibilidad.' },
      { title: 'Contacto', text: 'Formulario, teléfono y email para pedir información.' },
    ],
    modules: [
      { title: 'Web pública', text: 'Presentación del modelo de alquiler flexible y de por qué vivir en Murcia.' },
      { title: 'Alojamientos', text: 'Listado con la ficha de cada vivienda: tipo de estancia, superficie y disponibilidad.' },
      { title: 'Preguntas frecuentes', text: 'Las dudas habituales resueltas antes de contactar.' },
      { title: 'Reseñas', text: 'Opiniones de inquilinos que ya han vivido en sus alojamientos.' },
      { title: 'Formulario de contacto', text: 'Consultas directas al equipo, con aviso de privacidad.' },
      { title: 'Panel de administración', text: 'Acceso privado para que el equipo de 4 Stancias gestione su web.' },
      { title: 'Cookies y textos legales', text: 'Aviso de cookies con aceptar, rechazar o personalizar, y páginas legales.' },
    ],
    stack: ['Web a medida', 'Panel de administración', 'Formulario de contacto'],
    link: { href: 'https://www.4stancias.com', label: 'Visitar 4stancias.com' },
  },
];

export const method = [
  {
    title: 'Entendemos el trabajo',
    when: '1 hora, gratis',
    text: 'En una videollamada gratuita identificamos qué tareas consumen más tiempo y cuáles merece la pena automatizar.',
  },
  {
    title: 'Cerramos el alcance',
    when: 'Propuesta por escrito',
    text: 'Recibes una propuesta con las herramientas, el calendario, el presupuesto cerrado y los resultados que vamos a medir.',
  },
  {
    title: 'Construimos contigo',
    when: 'Demos cada dos semanas',
    text: 'Ves el software funcionando en demos quincenales. Lo ponemos en marcha, formamos a tu equipo y damos soporte tras la entrega.',
  },
];

export const faq = [
  {
    cat: 'Cómo trabajamos',
    q: '¿Trabajáis con cualquier tipo de empresa?',
    a: 'Trabajamos con empresas que ya facturan y tienen procesos que quieren mejorar. No hace falta ser grande: si pierdes más de cinco horas a la semana en tareas manuales, podemos ayudarte.',
  },
  {
    cat: 'Precio',
    q: '¿Cuánto cuesta una automatización?',
    a: 'La mayoría de proyectos arrancan desde 2.000 €, siempre con presupuesto cerrado y sin sorpresas.',
  },
  {
    cat: 'Cómo trabajamos',
    q: '¿Qué pasa si ya tenemos herramientas contratadas?',
    a: 'Trabajamos con lo que ya tienes. Conectamos y automatizamos tus herramientas actuales, sin obligarte a cambiarlas.',
  },
  {
    cat: 'Cómo trabajamos',
    q: '¿Necesitamos saber programar?',
    a: 'No. Todo tiene una interfaz pensada para tu equipo, e incluimos formación y soporte para que seáis autónomos desde el primer día.',
  },
  {
    cat: 'Soporte',
    q: '¿Ofrecéis soporte después de la entrega?',
    a: 'Sí. El soporte tras el lanzamiento está incluido, y hay planes de mantenimiento mensual si quieres un socio técnico permanente.',
  },
  {
    cat: 'Plazos',
    q: '¿Cuánto tardáis en tener algo funcionando?',
    a: 'La mayoría de automatizaciones, entre dos y cuatro semanas. Los proyectos más grandes se entregan por fases quincenales, y siempre ves avances reales.',
  },
];
