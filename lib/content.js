// Contenido de la web. Recupera los textos de la versión anterior que gustaban, sin los
// testimonios, las métricas sin respaldo ni los proyectos que ya no existen (KontAI).

export const hero = {
  titleLines: ['Software a medida', 'para tu negocio.'],
  lede: 'Hacemos el programa con el que funciona tu hotel, tu clínica, tu restaurante o tu empresa.',
};

// Las cuatro pantallas de la portada (components/Businesses.jsx). `scene` es el nombre de la
// maqueta (public/3d), de la pantalla del móvil (public/3d/pantallas) y de los vídeos (public/video).
export const businesses = [
  {
    scene: 'hotel',
    word: 'Hotel',
    line: 'Las reservas de Booking, Expedia y Airbnb entran solas en un mismo calendario.',
    cta: 'Ver Stayra OS',
    href: '/proyectos/stayra-os',
    credit: 'Lo usa un hotel de México. Datos de ejemplo.',
  },
  {
    scene: 'apartamentos',
    word: 'Pisos',
    line: 'Cada piso se visita en 3D y se consulta sin salir de casa.',
    cta: 'Ver 4 Stancias',
    href: '/proyectos/4stancias',
    credit: 'La web de 4 Stancias, en Murcia.',
  },
  {
    scene: 'clinica',
    word: 'Clínica',
    line: 'Los pacientes confirman su cita por WhatsApp. Nadie tiene que llamarlos.',
    cta: 'Ver ClinicNova',
    href: '/proyectos/clinicnova',
    credit: 'Nuestro programa para clínicas. Datos de ejemplo.',
  },
  {
    scene: 'restaurante',
    word: 'Restaurante',
    line: 'Reservas por WhatsApp y albaranes que se leen solos con una foto.',
    cta: 'Ver GastroNova',
    href: '/proyectos/gastronova',
    credit: 'Nuestro programa para restaurantes. Datos de ejemplo.',
  },
];

// TODO revisar antes de publicar: que cada servicio y cada herramienta citada sea algo que hacéis de verdad.
export const services = [
  {
    title: 'Software a medida',
    lead: 'Tu propio programa, hecho para cómo trabajas.',
    text: 'Diseñamos y programamos la aplicación completa, desde la base de datos hasta los cobros. Por ejemplo, el sistema con el que un hotel lleva reservas, limpieza, mantenimiento y caja.',
  },
  {
    title: 'Automatización e IA',
    lead: 'Facturas, citas y correos que se hacen solos.',
    text: 'Conectamos correo, WhatsApp y tus programas de gestión. Por ejemplo, una factura recibida por email se lee, se clasifica y queda preparada para revisar en Holded o A3.',
  },
  {
    title: 'CRM e integraciones',
    lead: 'Tus programas hablan entre sí. Nadie copia datos.',
    text: 'Migramos datos y conectamos HubSpot o Salesforce con el resto del negocio mediante APIs, para evitar registros duplicados y traspasos manuales.',
  },
  {
    title: 'Analítica y Power BI',
    lead: 'Ventas y costes en una sola pantalla.',
    text: 'Unificamos las fuentes con Python y procesos ETL. Así puedes cruzar inversión en marketing con ventas y saber cuánto cuesta captar un cliente.',
  },
  {
    title: 'Consultoría y CTO externo',
    lead: 'Te decimos qué construir primero y qué no.',
    text: 'Auditamos código, arquitectura y costes de nube. Priorizamos inversiones y trazamos una hoja de ruta que tu equipo pueda seguir.',
  },
];

// Proyectos. Todo lo que se describe aquí está comprobado en el código de cada producto
// o en la web publicada (4 Stancias). Sin cifras de resultados.
// `shots`: capturas de las aplicaciones de verdad (public/capturas). Los paneles internos se
// capturan con datos inventados para no enseñar los de ningún cliente.
export const projects = [
  {
    id: 'stayra',
    slug: 'stayra-os',
    tab: 'Hotel',
    name: 'Stayra OS',
    tag: 'Hotelería',
    kind: 'Producto propio',
    status: 'En uso en un hotel en México. Preparando la versión para más hoteles.',
    short: 'El programa con el que un hotel en México lleva reservas, limpieza, mantenimiento, caja y nóminas, desde el móvil y con un acceso para cada puesto.',
    before: 'Cada canal por su lado, y la limpieza y la caja en hojas de cálculo y mensajes.',
    now: 'Booking, Expedia, Airbnb, Vrbo y la venta directa entran en un mismo calendario.',
    who: 'En uso en un hotel en México',
    shotsNote: 'Pantallas de la aplicación con datos de ejemplo',
    shots: [
      { src: '/capturas/stayra-calendario', w: 600, h: 1298, kind: 'phone', alt: 'Calendario de Stayra OS en el móvil: habitaciones, noches y reservas coloreadas por canal' },
      { src: '/capturas/stayra-panel', w: 600, h: 1298, kind: 'phone', alt: 'Resumen diario de Stayra OS: llegadas, salidas, ocupación, existencias, incidencias y limpieza' },
      { src: '/capturas/stayra-mantenimiento', w: 600, h: 1298, kind: 'phone', alt: 'Mantenimiento en Stayra OS: averías por habitación con botones para aprobarlas o iniciarlas' },
    ],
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
    id: '4stancias',
    slug: '4stancias',
    tab: 'Alquiler',
    name: '4 Stancias',
    tag: 'Alquiler flexible',
    kind: 'Proyecto para cliente',
    status: 'En producción en 4stancias.com.',
    short: 'La web donde se ven y se consultan sus alojamientos, con recorrido 3D de cada loft, y el panel con el que el equipo lleva inquilinos, pagos y contratos.',
    before: 'Tenían que explicar de palabra un tipo de alquiler que casi nadie conoce.',
    now: 'La web lo explica, enseña cada piso por dentro y recibe las consultas.',
    who: 'Cliente: 4 Stancias, alquiler flexible en Murcia',
    shotsNote: 'Web publicada en 4stancias.com',
    shots: [
      { src: '/capturas/4stancias-recorrido', w: 1265, h: 784, kind: 'win', url: '4stancias.com/recorrido-3d', alt: 'Recorrido 3D de un loft en la web de 4 Stancias, con botones para pasar de una estancia a otra' },
      { src: '/capturas/4stancias-web', w: 1265, h: 784, kind: 'win', url: '4stancias.com', alt: 'Portada de la web de 4 Stancias con una vista de Murcia' },
    ],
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
      { title: 'Qué es Flex Living', text: 'El modelo explicado: contratos de 1 a 11 meses, vivienda amueblada y wifi incluido.' },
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
      { title: 'Recorrido 3D', text: 'Visita virtual de cada loft: se avanza de una estancia a otra pinchando en las puertas.' },
      { title: 'Panel de administración', text: 'Calendario de ocupación, inquilinos, pagos, contratos y reseñas en un acceso privado para el equipo.' },
      { title: 'Cookies y textos legales', text: 'Aviso de cookies con aceptar, rechazar o personalizar, y páginas legales.' },
    ],
    stack: ['React', 'Supabase', 'Recorrido 3D', 'Panel de administración'],
    link: { href: 'https://www.4stancias.com', label: 'Visitar 4stancias.com' },
  },
  {
    id: 'clinicnova',
    slug: 'clinicnova',
    tab: 'Clínica',
    name: 'ClinicNova',
    tag: 'Salud',
    kind: 'Producto propio',
    status: 'Listo para instalar. Plazas piloto abiertas para clínicas.',
    short: 'El programa con el que una clínica lleva su agenda. Los pacientes piden, confirman o cambian la cita por WhatsApp y el calendario se actualiza solo.',
    before: 'Recepción llama uno a uno para confirmar y los huecos se quedan vacíos.',
    now: 'El recordatorio sale solo y, si alguien cancela, el hueco se ofrece a otro paciente.',
    who: 'Producto propio para clínicas',
    shotsNote: 'Pantallas de la aplicación con datos de ejemplo',
    shots: [
      { src: '/capturas/clinicnova-agenda', w: 1280, h: 800, kind: 'win', url: 'ClinicNova · Citas', alt: 'Agenda de ClinicNova en el ordenador: calendario del mes y las citas del día con su estado' },
      { src: '/capturas/clinicnova-movil', w: 600, h: 1298, kind: 'phone', alt: 'Agenda del día de ClinicNova en el móvil, con citas confirmadas y botones de WhatsApp y llamada' },
    ],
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
    id: 'gastronova',
    slug: 'gastronova',
    tab: 'Restaurante',
    name: 'GastroNova',
    tag: 'Hostelería',
    kind: 'Producto propio',
    status: 'Listo para instalar. Plazas piloto abiertas para restaurantes.',
    short: 'El programa para llevar un restaurante: reservas por WhatsApp, plano de sala con alergias a la vista y albaranes que se leen solos con una foto.',
    before: 'Reservas apuntadas en papel y albaranes que alguien teclea a final de mes.',
    now: 'La reserva entra en su mesa y la IA pasa el albarán a datos para que solo lo revises.',
    who: 'Producto propio para restaurantes',
    shotsNote: 'Pantallas de la aplicación con datos de ejemplo',
    shots: [
      { src: '/capturas/gastronova-sala', w: 1280, h: 800, kind: 'win', url: 'GastroNova · Plano de sala', alt: 'Plano de sala de GastroNova: mesas libres, confirmadas y ocupadas, con nombre, hora y alergias' },
      { src: '/capturas/gastronova-albaranes', w: 1280, h: 800, kind: 'win', url: 'GastroNova · Albaranes', alt: 'Bandeja de albaranes y facturas de compra de GastroNova con el estado de revisión de cada documento' },
    ],
    subtitle:
      'Gestión para restaurantes: reservas por WhatsApp en el número del local, plano de sala, lectura de albaranes con IA, caja, ventas y horarios del equipo en un mismo sistema.',
    problem: {
      title: 'El restaurante se lleva entre el teléfono, una libreta y una carpeta de albaranes.',
      text: 'Las reservas llegan por teléfono y por WhatsApp en pleno servicio, las alergias se avisan de palabra y los albaranes se acumulan hasta que alguien los teclea. Cuando se sabe si el mes ha sido bueno, ya ha pasado.',
    },
    solution: {
      title: 'Sala, compras y caja en el mismo programa.',
      text: 'El cliente reserva escribiendo al WhatsApp del restaurante y la reserva aparece en su mesa y su turno, con sus alergias. Los albaranes se suben con una foto: la IA lee las líneas, comprueba que cuadran y avisa si un precio ha cambiado, y una persona los valida.',
    },
    steps: [
      { title: 'Reserva por WhatsApp', text: 'El cliente escribe al número del restaurante y elige día, hora y personas.' },
      { title: 'Mesa asignada', text: 'La reserva aparece en el plano de sala con su turno, sus alergias y sus notas.' },
      { title: 'Albarán con una foto', text: 'La IA extrae productos, cantidades y precios, y alguien del equipo lo revisa y lo valida.' },
      { title: 'Cuentas al día', text: 'Compras, ventas y caja se juntan en la cuenta de resultados y en los informes para la gestoría.' },
    ],
    modules: [
      { title: 'Reservas por WhatsApp', text: 'En el número oficial del restaurante, con un asistente y la opción de que conteste una persona.' },
      { title: 'Plano de sala', text: 'Mesas por zonas y turnos: libres, confirmadas y ocupadas, con la ocupación del servicio.' },
      { title: 'Clientes y alergias', text: 'Ficha de cada comensal con sus alergias, preferencias y visitas.' },
      { title: 'Albaranes y facturas con IA', text: 'Lectura desde foto o PDF, comprobación de importes y bandeja de revisión.' },
      { title: 'Proveedores y precios', text: 'Histórico de precios por producto y avisos cuando algo sube.' },
      { title: 'Materias y escandallos', text: 'Existencias y coste de cada plato a partir de las compras.' },
      { title: 'Control de caja', text: 'Cierres, movimientos y reparto de propinas.' },
      { title: 'Ventas del TPV', text: 'Importación de los tickets y cierres del TPV.' },
      { title: 'Cuenta de resultados', text: 'Ingresos, compras y margen del local en una sola pantalla.' },
      { title: 'Horarios y fichajes', text: 'Turnos del equipo, entradas, salidas y ausencias.' },
      { title: 'Informes para la gestoría', text: 'Libro de IVA y documentos preparados para enviar.' },
    ],
    stack: ['Next.js', 'Supabase', 'WhatsApp Cloud API', 'IA de lectura de documentos', 'Excel'],
    link: null,
  },
];

export const method = [
  { title: 'Nos lo cuentas', text: 'Una hora de videollamada, gratis.' },
  { title: 'Te damos un precio cerrado', text: 'Por escrito y antes de empezar.' },
  { title: 'Lo ves crecer', text: 'Una demo cada dos semanas hasta que está en marcha.' },
];

export const faq = [
  {
    cat: 'Precio',
    q: '¿Cuánto cuesta una automatización?',
    a: 'La mayoría de proyectos arrancan desde 2.000 €, siempre con presupuesto cerrado y sin sorpresas.',
  },
  {
    cat: 'Plazos',
    q: '¿Cuánto tardáis en tener algo funcionando?',
    a: 'La mayoría de automatizaciones, entre dos y cuatro semanas. Los proyectos más grandes se entregan por fases quincenales, y siempre ves avances reales.',
  },
  {
    cat: 'Cómo trabajamos',
    q: '¿Trabajáis con cualquier tipo de empresa?',
    a: 'Trabajamos con empresas que ya facturan y tienen procesos que quieren mejorar. No hace falta ser grande: si pierdes más de cinco horas a la semana en tareas manuales, podemos ayudarte.',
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
];
