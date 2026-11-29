export const projectData = {
  clinicnova: {
    tag: 'Salud',
    tagClass: 'tag-emerald',
    name: 'ClinicNova',
    subtitle: 'Gestión integral de clínicas con recordatorios inteligentes por WhatsApp, citas online y cobros automáticos con tarjeta.',
    bigStat: '-61%',
    bigLabel: 'ausencias de pacientes',
    problem: {
      title: 'Las clínicas pierden 4 horas al día llamando a pacientes que no van a venir',
      text: 'El personal de recepción dedica la mitad de su jornada a llamar uno a uno para confirmar citas. Los pacientes no contestan, olvidan las citas, y las clínicas pierden ingresos por huecos vacíos. El resultado: un equipo frustrado, huecos sin cubrir y una facturación muy por debajo de su capacidad real.'
    },
    solution: {
      title: 'Un sistema que confirma, recuerda y cobra sin intervención humana',
      text: 'ClinicNova envía recordatorios automáticos por WhatsApp 48h y 2h antes de cada cita. El paciente confirma, cancela o reagenda con un solo clic. Si cancela, el sistema ofrece el hueco a otros pacientes en lista de espera. Después de la consulta, el cobro se procesa automáticamente con tarjeta. Cero llamadas. Cero persecuciones.'
    },
    steps: [
      { title: 'Paciente reserva online', desc: 'Calendario inteligente integrado en la web de la clínica. El paciente elige día, hora y especialista.' },
      { title: 'WhatsApp automático 48h antes', desc: 'El sistema envía recordatorio con botones de confirmar, cancelar o reagendar. Sin instalar nada.' },
      { title: 'Confirmación o reasignación', desc: 'Si cancela, el hueco se ofrece automáticamente al siguiente paciente en lista de espera.' },
      { title: 'Cobro con tarjeta post-consulta', desc: 'Facturación automática tras la visita. Sin pasar por caja. Sin fricción.' }
    ],
    metrics: [
      { value: '-61%', label: 'Menos ausencias' },
      { value: '4h/día', label: 'Tiempo ahorrado' },
      { value: '98%', label: 'Tasa de lectura WhatsApp' },
      { value: '3 sem', label: 'Tiempo hasta resultados' }
    ],
    tech: ['Conectores automáticos', 'Canal de mensajería rápida', 'Cobros en línea seguros', 'Almacenamiento blindado', 'Estructura web ultraveloz', 'Base de datos corporativa', 'Sincronización instantánea', 'Temporizadores inteligentes']
  },

  kontai: {
    tag: 'Contabilidad',
    tagClass: 'tag-cyan',
    name: 'KontAI',
    subtitle: 'Lectura inteligente con inteligencia artificial que lee facturas, extrae datos contables, calcula impuestos y exporta a tu gestoría en segundos.',
    bigStat: '4.2s',
    bigLabel: 'por factura procesada',
    problem: {
      title: '20 minutos por factura. Multiplicado por 200 facturas al mes.',
      text: 'Los despachos contables y departamentos financieros procesan cientos de facturas manualmente cada mes. Abrir el PDF, leer el emisor, copiar el NIF, el importe, la base imponible, el tipo de IVA, la retención de IRPF... todo a mano. Un error de transcripción puede costar multas de Hacienda. Y el equipo vive en un estado permanente de estrés.'
    },
    solution: {
      title: 'IA que lee, clasifica y exporta facturas en 4.2 segundos',
      text: 'KontAI recibe facturas por email, WhatsApp o subida manual. La inteligencia artificial lectora extrae todos los campos contables: emisor, NIF/CIF, base imponible, tipo de IVA, retención IRPF, fecha, número de factura. Clasifica automáticamente el gasto por categoría contable y exporta a tu sistema contable. Sin copiar ni pegar. Sin errores humanos.'
    },
    steps: [
      { title: 'Recepción automática', desc: 'La factura llega por email, WhatsApp o se sube manualmente. El sistema la detecta automáticamente.' },
      { title: 'La IA lee y extrae datos', desc: 'Lee el documento, identifica campos (NIF, importes, IVA, IRPF) y estructura la información en formato contable.' },
      { title: 'Clasificación inteligente', desc: 'Asigna categoría contable, detecta duplicados y marca anomalías para revisión humana.' },
      { title: 'Exportación a ERP', desc: 'Los datos salen listos para tu programa de contabilidad o Excel. Un clic y están en tu gestoría.' }
    ],
    metrics: [
      { value: '4.2s', label: 'Por factura' },
      { value: '99.2%', label: 'Precisión de la IA' },
      { value: '200+', label: 'Facturas/mes procesadas' },
      { value: '20min→4s', label: 'Antes vs ahora' }
    ],
    tech: ['Inteligencia Artificial Visual', 'Lectura Inteligente de PDF', 'Conectores automáticos', 'Integración ERP', 'Almacenamiento blindado', 'Canal de mensajería rápida', 'Integración de correo electrónico', 'Procesador de archivos']
  },

  '4stancias': {
    tag: 'Turismo',
    tagClass: 'tag-amber',
    name: '4Stancias',
    subtitle: 'Automatización total de gestión de apartamentos turísticos. Reservas, check-in digital, mensajes automáticos y coordinación de limpieza.',
    bigStat: '30min',
    bigLabel: 'de gestión por semana',
    problem: {
      title: 'Gestionar 10 apartamentos te roba 30 horas a la semana',
      text: 'Cada reserva genera una cascada de tareas: responder al huésped, enviar instrucciones de check-in, coordinar limpieza, sincronizar calendarios entre Booking, Airbnb y la web propia, gestionar depósitos de seguridad, enviar códigos de acceso... Un propietario con 10 apartamentos pasa más tiempo gestionando que viviendo.'
    },
    solution: {
      title: 'Todo automatizado. Solo 30 minutos a la semana.',
      text: '4Stancias sincroniza todas las plataformas de alquiler en tiempo real, envía mensajes automáticos al huésped en cada fase (pre-llegada, check-in, check-out), coordina la limpieza automáticamente con el equipo, genera check-in digital con documentación legal, y centraliza toda la comunicación en un solo panel. El propietario pasa de 30 horas a 30 minutos semanales.'
    },
    steps: [
      { title: 'Reserva detectada', desc: 'El sistema detecta la nueva reserva en cualquier plataforma o directa y sincroniza calendarios automáticamente.' },
      { title: 'Mensajes pre-llegada', desc: 'WhatsApp automático al huésped: instrucciones de llegada, código de acceso, normas de la casa.' },
      { title: 'Check-in digital', desc: 'El huésped sube su documentación desde el móvil. Se genera el parte de viajeros para la policía automáticamente.' },
      { title: 'Coordinación de limpieza', desc: 'Al hacer checkout, el equipo de limpieza recibe la alerta con los detalles del próximo huésped.' }
    ],
    metrics: [
      { value: '30min', label: 'Gestión semanal' },
      { value: '100%', label: 'Sincronización de canales' },
      { value: '0', label: 'Conflictos de reserva' },
      { value: '4.9★', label: 'Media de valoraciones' }
    ],
    tech: ['Conectores automáticos', 'Canal de mensajería rápida', 'Integración de reservas', 'Sincronización de canales', 'Conexión de bases de datos', 'Creador de informes automatizado', 'Integración de oficina virtual']
  },

  staysync: {
    tag: 'Hotelería',
    tagClass: 'tag-violet',
    name: 'StaySync',
    subtitle: 'Gestor de canales + CRM + comunicación automatizada por WhatsApp para hoteles. Todas las plataformas de reservas sincronizadas en tiempo real.',
    bigStat: '0',
    bigLabel: 'overbookings',
    problem: {
      title: 'Un overbooking puede destruir 50 reseñas positivas en una noche',
      text: 'Los hoteles que gestionan disponibilidad en múltiples canales (Booking, Expedia, HotelBeds, web propia) viven con el miedo constante al overbooking. Cada minuto que un canal tarda en actualizar es un riesgo real. Y cuando ocurre, el daño reputacional es brutal: reseñas negativas, compensaciones económicas y pérdida de confianza.'
    },
    solution: {
      title: 'Sincronización en tiempo real. Cero overbookings. Cero.',
      text: 'StaySync conecta todos los canales de venta del hotel en un solo panel con sincronización bidireccional en tiempo real vía nuestro gestor de canales. Cuando entra una reserva en Booking, la disponibilidad se actualiza en todos los demás canales en menos de 30 segundos. Además, el CRM integrado clasifica huéspedes y los mensajes automáticos por WhatsApp mejoran la experiencia pre y post-estancia.'
    },
    steps: [
      { title: 'Conexión de canales', desc: 'El gestor de canales sincroniza Booking, Expedia, HotelBeds y web propia en tiempo real. Un solo panel.' },
      { title: 'Reserva → Gestión automática', desc: 'Cada reserva crea un perfil de huésped con historial, preferencias y canal de origen.' },
      { title: 'WhatsApp pre-estancia', desc: 'Mensaje automático con confirmación, instrucciones de llegada y servicios adicionales.' },
      { title: 'Post-estancia y fidelización', desc: 'Encuesta de satisfacción + invitación a reserva directa con descuento exclusivo.' }
    ],
    metrics: [
      { value: '0', label: 'Overbookings' },
      { value: '<30s', label: 'Sincronización' },
      { value: '+23%', label: 'Reserva directa' },
      { value: '20→6', label: 'Emails diarios' }
    ],
    tech: ['Sincronización multicanal', 'Conectores automáticos', 'Canal de mensajería rápida', 'Base de datos segura', 'Integración de canales hoteleros', 'Gestor de relaciones (CRM)', 'Sincronización instantánea']
  }
};

export const faq = [
              { q: '¿Trabajáis con cualquier tipo de empresa?', a: 'Trabajamos con empresas que ya facturan y tienen procesos que quieren optimizar. No necesitas ser grande — si pierdes más de 5 horas a la semana en tareas manuales, podemos ayudarte.' },
              { q: '¿Cuánto cuesta una automatización real?', a: 'La mayoría de proyectos arrancan desde 2.000€. Siempre presupuesto cerrado. Sin sorpresas. El ROI suele recuperarse en 60-90 días.' },
              { q: '¿Qué pasa si ya tenemos herramientas contratadas?', a: 'Perfecto. Trabajamos con lo que ya tienes. Conectamos, automatizamos y potenciamos tus herramientas actuales — no te obligamos a cambiar de stack.' },
              { q: '¿Necesitamos saber programar?', a: 'No. Todo tiene interfaz intuitiva. Incluimos formación y soporte para que tu equipo sea autónomo desde el día 1.' },
              { q: '¿Ofrecéis soporte después de la entrega?', a: 'Sí. Soporte post-lanzamiento incluido. Planes de mantenimiento mensual disponibles para quienes quieren un partner técnico permanente.' },
              { q: '¿Cuánto tardáis en tener algo funcionando?', a: '2-4 semanas la mayoría de automatizaciones. Proyectos más complejos se entregan en sprints quincenales — siempre ves avances reales, nunca promesas vacías.' }
            ];
