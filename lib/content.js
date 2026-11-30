// Contenido de la web. Recupera los textos de la versión anterior que gustaban, sin los
// testimonios, las métricas sin respaldo ni los proyectos que ya no existen (KontAI).

export const hero = {
  kicker: 'Consultoría tecnológica para pymes',
  titleLines: ['Tecnología a medida', 'de tu negocio.'],
  lede: 'Conectamos los datos, las herramientas y las personas de tu empresa. Y construimos el software que falta.',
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

export const projects = [
  {
    id: 'stayra',
    name: 'Stayra OS',
    tag: 'Hotelería',
    status: 'En uso en un hotel en México. Preparando la versión para más hoteles.',
    subtitle: 'El sistema operativo de un hotel: reservas de todos los canales, equipos, caja y huéspedes en un solo panel.',
    problem: {
      title: 'Un hotel con varios canales de venta vive con miedo al overbooking.',
      text: 'Booking, Expedia y la venta directa se gestionaban por separado, y la limpieza, el mantenimiento y la caja se coordinaban con hojas de cálculo y mensajes. Cada cambio había que apuntarlo a mano en varios sitios.',
    },
    solution: {
      title: 'Todo el hotel en un sistema propio, sincronizado con los canales.',
      text: 'Las reservas entran solas a través de Beds24 en un único calendario. Cada puesto tiene su vista con su PIN, la caja se lleva por sobres con acceso solo para dirección, y los huéspedes completan sus datos y envían el justificante de pago desde el móvil.',
    },
    steps: [
      { title: 'Reserva en cualquier canal', text: 'Booking, Expedia o venta directa: la reserva aparece en el calendario sin teclearla.' },
      { title: 'Datos del huésped', text: 'El huésped completa sus datos y envía el justificante de su transferencia desde el móvil.' },
      { title: 'Cada equipo, lo suyo', text: 'Recepción, limpieza y mantenimiento ven sus tareas al momento.' },
      { title: 'Caja y finanzas', text: 'Ingresos y gastos ordenados por sobres, protegidos para la dirección.' },
    ],
    stack: ['Beds24', 'Booking y Expedia', 'Pagos por transferencia', 'Asistente con IA', 'Base de datos propia'],
  },
  {
    id: 'clinicnova',
    name: 'ClinicNova',
    tag: 'Salud',
    status: 'Listo. Buscamos las primeras clínicas piloto.',
    subtitle: 'Gestión de clínicas con recordatorios por WhatsApp, citas online y cobros con tarjeta.',
    problem: {
      title: 'Recepción pasa horas llamando a pacientes para confirmar citas.',
      text: 'Los pacientes no contestan u olvidan la cita, quedan huecos sin cubrir y la agenda rinde por debajo de su capacidad real.',
    },
    solution: {
      title: 'Un sistema que confirma, recuerda y cobra sin llamadas.',
      text: 'ClinicNova envía recordatorios por WhatsApp antes de cada cita. El paciente confirma, cancela o cambia la cita con un clic, y el cobro con tarjeta se hace después de la consulta.',
    },
    steps: [
      { title: 'El paciente reserva online', text: 'Elige día, hora y profesional desde la web de la clínica.' },
      { title: 'Recordatorio por WhatsApp', text: 'Con botones para confirmar, cancelar o cambiar. Sin instalar nada.' },
      { title: 'Huecos aprovechados', text: 'Si alguien cancela, el hueco vuelve a estar disponible al momento.' },
      { title: 'Cobro con tarjeta', text: 'Tras la visita, sin pasar por caja.' },
    ],
    stack: ['WhatsApp', 'Citas online', 'Pagos con tarjeta', 'Calendario'],
  },
  {
    id: '4stancias',
    name: '4Stancias',
    tag: 'Turismo',
    status: null,
    subtitle: 'Gestión de apartamentos turísticos: reservas, check-in digital, mensajes automáticos y coordinación de limpieza.',
    problem: {
      title: 'Cada reserva genera una cascada de tareas.',
      text: 'Responder al huésped, enviar instrucciones de llegada, coordinar la limpieza, sincronizar calendarios entre plataformas y preparar el parte de viajeros. Con varios apartamentos, la gestión se come el día.',
    },
    solution: {
      title: 'Las tareas repetitivas pasan a hacerse solas.',
      text: '4Stancias sincroniza las plataformas de alquiler, envía mensajes al huésped en cada fase de la estancia, genera el check-in digital con la documentación legal y avisa al equipo de limpieza.',
    },
    steps: [
      { title: 'Reserva detectada', text: 'En cualquier plataforma o directa, con los calendarios sincronizados.' },
      { title: 'Mensajes antes de llegar', text: 'Instrucciones, código de acceso y normas de la casa por WhatsApp.' },
      { title: 'Check-in digital', text: 'El huésped sube su documentación y se genera el parte de viajeros.' },
      { title: 'Limpieza coordinada', text: 'Tras la salida, el equipo recibe el aviso con los datos del siguiente huésped.' },
    ],
    stack: ['Plataformas de alquiler', 'WhatsApp', 'Check-in digital', 'Parte de viajeros'],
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
    q: '¿Trabajáis con cualquier tipo de empresa?',
    a: 'Trabajamos con empresas que ya facturan y tienen procesos que quieren mejorar. No hace falta ser grande: si pierdes más de cinco horas a la semana en tareas manuales, podemos ayudarte.',
  },
  {
    q: '¿Cuánto cuesta una automatización?',
    a: 'La mayoría de proyectos arrancan desde 2.000 €, siempre con presupuesto cerrado y sin sorpresas.',
  },
  {
    q: '¿Qué pasa si ya tenemos herramientas contratadas?',
    a: 'Trabajamos con lo que ya tienes. Conectamos y automatizamos tus herramientas actuales, sin obligarte a cambiarlas.',
  },
  {
    q: '¿Necesitamos saber programar?',
    a: 'No. Todo tiene una interfaz pensada para tu equipo, e incluimos formación y soporte para que seáis autónomos desde el primer día.',
  },
  {
    q: '¿Ofrecéis soporte después de la entrega?',
    a: 'Sí. El soporte tras el lanzamiento está incluido, y hay planes de mantenimiento mensual si quieres un socio técnico permanente.',
  },
  {
    q: '¿Cuánto tardáis en tener algo funcionando?',
    a: 'La mayoría de automatizaciones, entre dos y cuatro semanas. Los proyectos más grandes se entregan por fases quincenales, y siempre ves avances reales.',
  },
];
