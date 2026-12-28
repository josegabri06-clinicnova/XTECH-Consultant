// Texto largo de las páginas de servicio y de sector: explicaciones, pasos, precios y más
// preguntas frecuentes. Google y los buscadores con IA (ChatGPT, Perplexity, Copilot, Gemini)
// citan páginas que responden a la pregunta completa, no solo con un titular.
// Misma regla que el resto de la web: nada de cifras, clientes ni resultados inventados.

export const serviceExtra = {
  'software-a-medida': {
    sections: [
      {
        h: 'Qué es el software a medida',
        p: [
          'Un software a medida es un programa diseñado y desarrollado para una empresa concreta, a partir de cómo trabaja ella, en lugar de adaptar la empresa a un programa genérico. Puede ser una aplicación web para el equipo, un portal donde tus clientes hacen pedidos o reservas, un panel que une datos de varios sistemas o un producto digital que vendes a terceros.',
          'En XTech Consultant hacemos software a medida para pymes y empresas de toda España: escuchamos el proceso, lo traducimos a pantallas y datos, lo programamos y lo mantenemos. Trabajamos en remoto, por videollamada, y hablas siempre con las personas que escriben el código.',
        ],
      },
      {
        h: 'Qué aplicaciones a medida desarrollamos',
        p: ['La programación a medida cubre desde una herramienta interna con pocas pantallas hasta el sistema con el que funciona todo un negocio. Estos son los tipos de proyecto que hacemos, con ejemplos reales:'],
        list: [
          'Programas de gestión para un negocio concreto: [Stayra OS](/proyectos/stayra-os) lleva las reservas, la limpieza, el mantenimiento, la caja y las nóminas de un hotel en México.',
          'Aplicaciones empresariales con WhatsApp e IA: [ClinicNova](/proyectos/clinicnova) gestiona la agenda de una clínica con un asistente de citas, y [GastroNova](/proyectos/gastronova) recibe las reservas de un restaurante y lee sus albaranes con una foto.',
          'Webs con panel de administración: la web de [4 Stancias](/proyectos/4stancias) enseña cada piso con un recorrido 3D y su panel lleva inquilinos, pagos y contratos.',
          'Integraciones entre programas: tu web, tu CRM, tu facturación y tus canales de venta pasando datos sin que nadie los copie. Lo contamos en [CRM e integraciones](/servicios/crm-integraciones).',
          'Automatizaciones a medida: facturas, citas, avisos e informes que se hacen solos. Lo contamos en [automatización con IA](/servicios/automatizacion-ia).',
        ],
      },
      {
        h: 'Software a medida para pymes',
        p: [
          'No hace falta ser una gran empresa para tener un programa propio. Trabajamos con pymes que ya facturan y tienen procesos que quieren mejorar: si tu equipo pierde varias horas a la semana en tareas manuales, copiando datos o cuadrando hojas de cálculo, probablemente compense.',
          'Para que la inversión sea razonable, empezamos por una primera versión con lo imprescindible, la ponemos a funcionar y la ampliamos por fases con lo que el equipo pide al usarla. Si trabajas en hostelería o salud, mira lo que hacemos para [hoteles](/sectores/hoteles), [restaurantes](/sectores/restaurantes) y [clínicas](/sectores/clinicas).',
        ],
      },
      {
        h: 'Cuándo compensa hacerlo a medida',
        p: ['Un programa estándar suele ser la opción más barata cuando tu forma de trabajar es la habitual en tu sector. El desarrollo a medida compensa cuando:'],
        list: [
          'Tu proceso es lo que te diferencia y ningún programa del mercado lo cubre sin rodeos.',
          'Pagas varias suscripciones que no se hablan entre sí y alguien pasa datos a mano de una a otra.',
          'Trabajas con hojas de cálculo compartidas que ya fallan: versiones duplicadas, errores, nadie sabe cuál es la buena.',
          'Quieres un producto digital propio para tus clientes, sin depender de las condiciones de una plataforma.',
          'Las licencias por usuario de un programa estándar crecen más rápido que tu equipo.',
        ],
        after: 'Si no lo tienes claro, en la primera llamada te decimos con sinceridad si te conviene más un programa del mercado. Explicamos cómo decidirlo en la guía [Software a medida o programa estándar](/guias/software-a-medida-o-estandar).',
      },
      {
        h: 'Cómo es un proyecto, paso a paso',
        list: [
          'Diagnóstico gratuito: una videollamada de una hora para entender el proceso, quién lo usa y qué problema resuelve.',
          'Propuesta por escrito: alcance, pantallas principales, tecnologías, calendario por fases y presupuesto cerrado.',
          'Diseño: preparamos las pantallas clave para que las valides antes de programar.',
          'Desarrollo por fases: cada dos semanas ves el software funcionando en una demo y puedes pedir cambios a tiempo.',
          'Puesta en marcha: migramos tus datos, formamos al equipo y dejamos el sistema en producción.',
          'Soporte y mantenimiento: el soporte tras la entrega está incluido y hay planes mensuales para seguir mejorándolo.',
        ],
      },
      {
        h: 'Con qué tecnología lo construimos',
        p: [
          'Desarrollamos aplicaciones web modernas con Next.js y React, bases de datos PostgreSQL en Supabase y despliegue en Vercel. Para cobros usamos Stripe, para mensajería la API oficial de WhatsApp (WhatsApp Cloud API) y, cuando aporta, modelos de IA de OpenAI. Son tecnologías muy extendidas, así que tu software no depende de nosotros para siempre: cualquier equipo con experiencia puede mantenerlo.',
          'Las aplicaciones funcionan en ordenador, tablet y móvil desde el navegador, y se pueden instalar en el móvil como una app.',
        ],
      },
      {
        h: 'Precio y plazos',
        p: [
          'Los proyectos de software a medida arrancan desde 2.000 € y siempre trabajamos con presupuesto cerrado: sabes lo que vas a pagar antes de empezar. Lo que más influye en el precio es el número de pantallas y perfiles de usuario, las integraciones con otros programas, los pagos y la cantidad de datos que hay que migrar. Lo explicamos en detalle en la guía [Cuánto cuesta un software a medida](/guias/cuanto-cuesta-software-a-medida).',
          'Los proyectos grandes se entregan por fases: primero lo que más trabajo te quita, y después se amplía con lo que el equipo pide de verdad al usarlo. Las automatizaciones más sencillas suelen estar funcionando en dos a cuatro semanas.',
        ],
      },
    ],
    faq: [
      { q: '¿Hacéis aplicaciones móviles?', a: 'Hacemos aplicaciones web que funcionan en cualquier móvil y se pueden instalar en la pantalla de inicio como una app. Si tu caso necesita una app nativa en App Store o Google Play, lo valoramos en la propuesta.' },
      { q: '¿Trabajáis con empresas fuera de Murcia?', a: 'Sí. Trabajamos 100 % en remoto para empresas de toda España y también de otros países; por ejemplo, Stayra OS funciona a diario en un hotel en México.' },
      { q: '¿Qué pasa si más adelante quiero cambiar de proveedor?', a: 'Usamos tecnologías estándar y documentamos el proyecto para que otro equipo pueda continuar. La propiedad del código se acuerda por escrito en la propuesta.' },
      { q: '¿Podéis continuar un software que hizo otra empresa?', a: 'Sí, si tenemos acceso al código. Primero hacemos una auditoría para decirte en qué estado está y qué cuesta mantenerlo o rehacer partes.' },
      { q: '¿Programación a medida y software a medida es lo mismo?', a: 'En la práctica, sí: las dos expresiones se refieren a un programa hecho para una empresa concreta. El desarrollo de software a medida incluye además el análisis del proceso, el diseño de las pantallas, la puesta en marcha y el mantenimiento, no solo escribir el código.' },
      { q: '¿Hacéis desarrollo a medida para pymes?', a: 'Sí. Empezamos por una primera versión con lo imprescindible, con presupuesto cerrado desde 2.000 €, y la ampliamos por fases.' },
    ],
    guides: ['cuanto-cuesta-software-a-medida', 'software-a-medida-o-estandar', 'como-elegir-empresa-desarrollo-software'],
  },

  'automatizacion-ia': {
    sections: [
      {
        h: 'Qué significa automatizar un proceso',
        p: [
          'Automatizar un proceso es conseguir que una tarea repetitiva se haga sola cada vez que ocurre algo: llega un correo, alguien rellena un formulario, se acerca una cita o termina el mes. Los programas que ya usas se conectan entre sí y la información pasa de uno a otro sin que nadie la copie.',
          'La inteligencia artificial añade lo que antes necesitaba a una persona: leer una factura en PDF, entender qué pide un cliente por WhatsApp o resumir un correo largo. Nosotros la usamos donde ahorra trabajo de verdad y siempre con una persona que revisa lo importante.',
        ],
      },
      {
        h: 'Por dónde empezar',
        p: ['El mejor primer proceso para automatizar cumple tres condiciones:'],
        list: [
          'Se repite a menudo: cada día o cada semana.',
          'Sigue reglas claras, aunque tenga excepciones.',
          'Hoy consume tiempo de alguien o provoca errores que cuestan dinero.',
        ],
        after: 'Registrar facturas de proveedores, confirmar citas, contestar preguntas frecuentes y preparar el informe semanal suelen ser los primeros candidatos. Lo contamos con más detalle en la guía [Qué automatizar primero en una pyme](/guias/que-automatizar-primero-pyme).',
      },
      {
        h: 'La IA, con una persona al mando',
        p: [
          'Un asistente de IA puede equivocarse, así que diseñamos cada automatización para que lo dudoso pase por una persona: una factura que no cuadra queda marcada para revisar, y en un chat de WhatsApp el equipo puede tomar el relevo en cualquier momento. Así ganas tiempo sin perder el control.',
        ],
      },
    ],
    faq: [
      { q: '¿Qué diferencia hay entre automatización e inteligencia artificial?', a: 'La automatización ejecuta pasos fijos (si llega X, haz Y). La IA se encarga de lo que necesita interpretar: leer un documento, entender un mensaje o redactar una respuesta. Lo habitual es combinarlas.' },
      { q: '¿Mis datos se usan para entrenar la IA?', a: 'Usamos los servicios de IA en modo empresa, a través de su API, donde los datos que envías no se usan para entrenar los modelos según las condiciones del proveedor. Te lo detallamos en la propuesta.' },
    ],
    guides: ['que-automatizar-primero-pyme', 'cuanto-cuesta-software-a-medida'],
  },

  'analitica-power-bi': {
    sections: [
      {
        h: 'Cómo es un proyecto de cuadro de mando',
        list: [
          'Elegimos contigo las preguntas que el panel tiene que responder: cuánto vendes, cuánto ganas y dónde se va el dinero.',
          'Conectamos las fuentes: programa de gestión, tienda online, CRM, publicidad y hojas de cálculo.',
          'Limpiamos y unificamos los datos con Python para que las cifras cuadren entre departamentos.',
          'Montamos el cuadro de mando en Power BI y lo dejamos actualizándose solo.',
          'Formamos al equipo para que lo use y sepa leerlo.',
        ],
      },
      {
        h: 'Qué puedes ver en un mismo panel',
        p: [
          'Ventas por cliente, producto y canal; márgenes reales después de costes; evolución mes a mes; coste de captar un cliente cruzando publicidad con ventas; y alertas cuando un indicador se sale de lo normal. Cada empresa necesita indicadores distintos, así que los definimos contigo en lugar de usar una plantilla.',
        ],
      },
    ],
    guides: ['que-automatizar-primero-pyme'],
  },

  'crm-integraciones': {
    sections: [
      {
        h: 'Cómo migramos a un CRM sin perder datos',
        list: [
          'Inventario: localizamos dónde están hoy tus clientes y contactos (Excel, correo, programa de facturación, web).',
          'Limpieza: quitamos duplicados y unificamos formatos antes de migrar.',
          'Configuración: adaptamos el CRM a tus etapas de venta, campos y permisos.',
          'Integración: conectamos el CRM con tu web, formularios, correo y facturación para que los datos entren solos.',
          'Formación: el equipo aprende a usarlo con sus propios clientes, no con ejemplos.',
        ],
      },
      {
        h: 'Integraciones a medida entre programas',
        p: [
          'Muchas herramientas no tienen una integración oficial entre ellas, pero casi todas ofrecen una API o permiten exportar datos. Con eso construimos el puente: lo que se crea en un programa aparece en el otro, con registro de lo que se ha sincronizado y avisos si algo falla.',
        ],
      },
    ],
    guides: ['software-a-medida-o-estandar'],
  },

  'consultoria-cto-externo': {
    sections: [
      {
        h: 'Qué recibes en una auditoría técnica',
        list: [
          'Un informe del estado del código y la arquitectura, explicado sin jerga.',
          'Riesgos detectados: seguridad básica, dependencias sin mantener, copias de seguridad y accesos.',
          'Costes de servidores y licencias, con propuestas para reducirlos.',
          'Una hoja de ruta priorizada: qué arreglar ya, qué puede esperar y qué conviene rehacer.',
        ],
      },
      {
        h: 'Para quién es un CTO externo',
        p: [
          'Para empresas que dependen de la tecnología pero no tienen a nadie técnico en la dirección: una pyme con un software hecho por un proveedor, una empresa que va a invertir en un desarrollo grande o una startup que necesita criterio técnico antes de contratar su propio equipo.',
        ],
      },
    ],
    guides: ['como-elegir-empresa-desarrollo-software', 'software-a-medida-o-estandar'],
  },
};

export const sectorExtra = {
  clinicas: {
    services: ['software-a-medida', 'automatizacion-ia'],
    sections: [
      {
        h: 'Un software de clínica centrado en WhatsApp',
        p: [
          'La mayoría de pacientes ya escribe a su clínica por WhatsApp. ClinicNova convierte ese canal en la puerta de entrada de la agenda: el paciente pide cita, el asistente le ofrece huecos reales del profesional adecuado y la cita queda confirmada sin pasar por recepción. Antes de la visita recibe un recordatorio con botones para confirmar, cancelar o cambiar, y si alguien cancela, el hueco se ofrece a otros pacientes.',
          'Si tu clínica necesita algo distinto, partimos de ClinicNova y lo adaptamos, o desarrollamos un [software de clínica a medida](/servicios/software-a-medida).',
        ],
      },
    ],
  },
  restaurantes: {
    services: ['software-a-medida', 'automatizacion-ia'],
    steps: [
      { title: 'El cliente escribe', text: 'Al WhatsApp de tu restaurante, a cualquier hora, para reservar mesa.' },
      { title: 'Reserva en la sala', text: 'La reserva entra en el turno y la zona que toca, con sus alergias y preferencias.' },
      { title: 'Recordatorio', text: 'El cliente recibe un aviso antes de venir y puede confirmar o cancelar.' },
      { title: 'Servicio', text: 'El equipo marca las llegadas y ve la sala en tiempo real.' },
    ],
    sections: [
      {
        h: 'Reservas sin comisiones por comensal',
        p: [
          'Las plataformas de reservas cobran por cada comensal y se quedan con la relación con tu cliente. GastroNova funciona con el WhatsApp de tu propio restaurante y una tarifa fija: los clientes y sus datos son tuyos, y no ven anuncios de otros locales.',
        ],
      },
    ],
  },
  hoteles: {
    services: ['software-a-medida', 'analitica-power-bi'],
    sections: [
      {
        h: 'Un PMS hecho dentro de un hotel real',
        p: [
          'Stayra OS no nació en una oficina: lo construimos a medida para un hotel en México que vende en Booking, Expedia, Airbnb, Vrbo y venta directa, y lo usa a diario. Cada módulo responde a un problema que el equipo del hotel tenía: reservas que se pasaban a mano, limpieza coordinada por mensajes y caja en hojas de cálculo.',
          'Si gestionas un hotel, apartamentos turísticos o alojamientos de media estancia, Stayra OS se puede adaptar a tu operación.',
        ],
      },
    ],
  },
};
