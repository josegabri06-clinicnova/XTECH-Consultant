// Guías: respuestas completas a las preguntas que hacen las empresas antes de contratar
// software a medida. Son el tipo de página que más citan Google y los buscadores con IA.
// Regla: consejos generales honestos y datos de XTech que se puedan demostrar. Sin estadísticas
// de mercado inventadas ni precios de otras empresas.
//
// Lo que se ve de primeras es muy poco: `gancho` (la respuesta en una frase), los títulos y,
// en cada sección, frases cortas. El texto completo sigue en la página, plegado, porque es lo
// que leen Google y los buscadores con IA: no lo borres al retocar lo visible.
//   tone / art  color y dibujo de la guía (public/guias, scripts/video/grabar.mjs guias)
//   ver         cómo se enseña la sección: suma, filas, versus, cifras, balanza, frases,
//               cartas, puntos, repaso o pasos (components/Guide.jsx)
//   corto       frase corta de cada punto de `list`; si no hay, vale lo de antes de los dos puntos

export const guias = [
  {
    slug: 'cuanto-cuesta-software-a-medida',
    tone: 'restaurante',
    art: 'coste',
    gancho: 'Desde 2.000 €, con precio cerrado. El resto depende de siete cosas.',
    title: '¿Cuánto cuesta un software a medida en España? Factores y cómo ahorrar',
    h1: '¿Cuánto cuesta un software a medida?',
    description:
      'Qué determina el precio de un software a medida, modelos de precio y tarifas, qué debe incluir el presupuesto y cómo reducirlo sin perder lo importante. Con los precios de XTech Consultant.',
    lede:
      'Es la primera pregunta de casi todas las empresas, y la respuesta honesta es «depende». Aquí explicamos de qué depende exactamente, cómo se cobra el desarrollo, qué debe incluir un presupuesto, qué costes hay después del lanzamiento y cómo acotar la inversión antes de empezar.',
    published: '2026-12-16',
    updated: '2026-12-28',
    services: ['software-a-medida', 'automatizacion-ia'],
    answer:
      'El precio de un software a medida depende sobre todo del número de pantallas y perfiles de usuario, de las integraciones con otros programas, de si incluye pagos y de cuántos datos hay que migrar. En XTech Consultant los proyectos arrancan desde 2.000 € con presupuesto cerrado, y los más grandes se dividen en fases para repartir la inversión.',
    sections: [
      {
        h: 'Qué determina el precio',
        ver: 'suma',
        p: ['Un software a medida no tiene precio de catálogo porque cada proyecto es distinto, pero el coste siempre sale de los mismos factores:'],
        list: [
          'Número de pantallas y funciones: no es lo mismo un formulario con un panel que un sistema con agenda, facturación y estadísticas.',
          'Perfiles de usuario y permisos: cada rol (dirección, equipo, clientes) necesita sus vistas y sus reglas.',
          'Integraciones: conectar con tu programa de contabilidad, un CRM, WhatsApp, un channel manager o una pasarela de pago añade trabajo, sobre todo si la otra herramienta no tiene una buena API.',
          'Pagos: cobrar con tarjeta, gestionar suscripciones o devoluciones exige más pruebas y más cuidado.',
          'Migración de datos: pasar años de clientes, pedidos o historiales desde hojas de cálculo u otro programa lleva tiempo de limpieza.',
          'Diseño: una herramienta interna puede ser sobria; un portal que usan tus clientes merece más trabajo de interfaz.',
          'Inteligencia artificial: leer documentos, atender chats o responder sobre tus datos suma desarrollo y un coste de uso mensual.',
        ],
      },
      {
        h: 'Costes después del desarrollo',
        ver: 'filas',
        p: ['Al comparar presupuestos conviene preguntar también por lo que se paga cada mes cuando el software ya funciona:'],
        list: [
          'Alojamiento y base de datos: los servicios en la nube cobran según el uso; para una pyme suele ser un coste pequeño.',
          'Servicios de terceros: mensajes de plantilla de WhatsApp, comisiones de la pasarela de pago o consumo de la IA.',
          'Mantenimiento: actualizaciones de seguridad, copias de seguridad y pequeños cambios. En XTech el soporte tras la entrega está incluido y hay planes mensuales para quien quiere un socio técnico permanente.',
        ],
      },
      {
        h: 'Cómo reducir el presupuesto sin perder lo importante',
        ver: 'filas',
        corto: ['Empieza por lo imprescindible', 'Conecta lo que ya pagas', 'App web antes que app nativa', 'Ordena tus datos', 'Precio cerrado por fases'],
        list: [
          'Empieza por una primera versión con lo imprescindible y amplía con lo que el equipo pida al usarla.',
          'Aprovecha las herramientas que ya pagas: a veces basta con conectarlas en lugar de sustituirlas.',
          'Valora si una aplicación web instalable en el móvil te sirve antes de pedir apps nativas para iOS y Android.',
          'Prepara tus datos: unas hojas de cálculo ordenadas abaratan la migración.',
          'Pide presupuesto cerrado por fases, para pagar por avances que puedes ver.',
        ],
      },
      {
        h: 'Modelos de precio y tarifas de desarrollo',
        ver: 'versus',
        versus: [
          { t: 'Precio cerrado', d: 'Pagas lo acordado por escrito. Así trabajamos.', si: true },
          { t: 'Por horas', d: 'Pagas el tiempo que se dedique.' },
          { t: 'Por fases', d: 'Cada entrega tiene su propio precio.' },
          { t: 'Cuota mensual', d: 'Un fijo al mes cuando ya está funcionando.' },
        ],
        mas: 'Qué tiene de bueno y de malo cada una',
        p: [
          'Las empresas de desarrollo cobran el software de cuatro formas. Conviene saber cuál te están ofreciendo, porque dos cifras iguales pueden significar cosas muy distintas:',
        ],
        list: [
          'Precio cerrado: pagas un alcance acordado por escrito, sea cual sea el tiempo que lleve. Sabes lo que vas a invertir antes de empezar; a cambio, el alcance tiene que estar bien definido.',
          'Por horas o bolsa de horas: pagas el tiempo que se dedica, sea mucho o poco. Es flexible para tareas pequeñas o difíciles de definir, pero el coste final no se conoce hasta el final.',
          'Por fases: el proyecto se divide en entregas con su propio precio. Cada fase termina con algo que ya puedes usar y decides si sigues con la siguiente.',
          'Cuota mensual: una cantidad fija al mes por mantenimiento, mejoras o por usar un programa ya hecho (el modelo de los SaaS). Es lo que se paga cuando el software ya está funcionando.',
        ],
        after:
          'Si te dan una tarifa por hora, pide también cuántas horas calculan para cada parte del proyecto: la tarifa sola no dice cuánto vas a pagar. Nosotros trabajamos con presupuesto cerrado y, en los proyectos grandes, por fases; los cambios grandes que surgen por el camino se presupuestan aparte antes de hacerlos.',
      },
      {
        h: 'Qué debe incluir un presupuesto de software',
        ver: 'repaso',
        corto: ['El alcance', 'Lo que no entra', 'Las integraciones', 'La migración de datos', 'El calendario por fases', 'Cómo se paga', 'El soporte después de la entrega', 'De quién es el código', 'Los costes de cada mes'],
        mas: 'Para comparar varios presupuestos',
        p: ['Un buen presupuesto se puede comparar con otro y no deja dudas sobre lo que recibes. Antes de firmar, comprueba que detalla:'],
        list: [
          'El alcance: pantallas o funciones principales y qué hace cada perfil de usuario.',
          'Lo que no entra, por escrito, para que no haya malentendidos al final.',
          'Las integraciones con otros programas y quién paga sus licencias o su consumo.',
          'La migración de datos: qué se pasa, desde dónde y quién lo revisa.',
          'El calendario por fases y cuándo verás cada avance funcionando.',
          'Cómo se paga: por hitos o fases, no todo por adelantado.',
          'El soporte tras la entrega y lo que cuesta el mantenimiento después.',
          'La propiedad del código y a nombre de quién quedan el dominio, los servidores y las cuentas.',
          'Los costes mensuales de terceros: alojamiento, mensajes de WhatsApp, pasarela de pago o consumo de IA.',
        ],
        after: 'Si comparas varias propuestas, en la guía [Cómo elegir una empresa de desarrollo de software](/guias/como-elegir-empresa-desarrollo-software) tienes las preguntas que conviene hacer a cada proveedor.',
      },
      {
        h: 'Cuánto cuesta con XTech Consultant',
        ver: 'cifras',
        cifras: [
          { n: '2.000 €', t: 'Desde aquí arrancan los proyectos' },
          { n: '2 a 4 semanas', t: 'Lo que suele tardar una automatización sencilla' },
          { n: '1 hora', t: 'De videollamada gratis antes de darte una cifra' },
        ],
        mas: 'Cómo llegamos a tu precio',
        proyectos: ['stayra', 'clinicnova', 'gastronova', '4stancias'],
        p: [
          'Los proyectos arrancan desde 2.000 €, con presupuesto cerrado y por escrito. Antes de darte una cifra hacemos una videollamada gratuita de una hora para entender el proceso; después recibes una propuesta con alcance, calendario por fases y precio. Las automatizaciones más sencillas suelen estar funcionando en dos a cuatro semanas, y los proyectos grandes se entregan por fases con demos cada dos semanas.',
          'Puedes ver ejemplos de lo que hemos construido en [Stayra OS](/proyectos/stayra-os), [ClinicNova](/proyectos/clinicnova), [GastroNova](/proyectos/gastronova) y [4 Stancias](/proyectos/4stancias), y cómo trabajamos en nuestro servicio de [desarrollo de software a medida](/servicios/software-a-medida).',
        ],
      },
    ],
    faq: [
      { q: '¿Por qué los presupuestos de software a medida varían tanto?', a: 'Porque cada empresa entiende algo distinto por «una aplicación». Dos presupuestos solo se pueden comparar si describen el mismo alcance: pantallas, perfiles, integraciones, pagos, migración de datos, soporte y propiedad del código.' },
      { q: '¿Es más barato un programa estándar?', a: 'Al principio casi siempre. A medio plazo depende de cuántas licencias pagues, de cuánto trabajo manual te ahorre y de si el programa se adapta a tu forma de trabajar o tu equipo tiene que dar rodeos.' },
      { q: '¿Se puede pagar por fases?', a: 'Sí. En proyectos grandes dividimos el trabajo en fases con su propio precio, y cada fase termina con algo que ya puedes usar.' },
      { q: '¿Cuánto vale un software sencillo?', a: 'Depende de lo que haga, pero lo más sencillo suele ser automatizar una tarea concreta o una herramienta interna con pocas pantallas. En XTech Consultant los proyectos arrancan desde 2.000 € y una automatización sencilla suele estar funcionando en dos a cuatro semanas.' },
      { q: '¿Es mejor pagar por horas o un precio cerrado?', a: 'Para un proyecto con un objetivo claro, el precio cerrado te deja saber lo que vas a invertir antes de empezar. Las horas encajan mejor en tareas pequeñas o difíciles de definir. Si te ofrecen horas, pide una estimación de cuántas harán falta.' },
    ],
  },

  {
    slug: 'software-a-medida-o-estandar',
    tone: 'apartamentos',
    art: 'decidir',
    gancho: 'Si trabajas como todos, un programa estándar. Si trabajas a tu manera, uno a medida.',
    title: 'Software a medida o programa estándar (SaaS): cómo decidir',
    h1: 'Software a medida o programa estándar: cómo decidir',
    description:
      'Ventajas e inconvenientes del software a medida frente a un programa estándar o SaaS, cuándo compensa cada uno y la opción intermedia: conectar lo que ya usas.',
    lede:
      'Antes de encargar un desarrollo conviene preguntarse si ya existe un programa que lo resuelva. Esta guía te ayuda a decidirlo con criterios concretos, y te cuenta la tercera vía que muchas empresas olvidan.',
    published: '2026-12-16',
    updated: '2026-12-28',
    services: ['software-a-medida', 'crm-integraciones'],
    answer:
      'Un programa estándar compensa cuando tu proceso es el habitual de tu sector y el programa lo cubre sin rodeos. El software a medida compensa cuando tu forma de trabajar es lo que te diferencia, cuando necesitas unir varios sistemas o cuando quieres un producto digital propio. Muchas veces la mejor opción es intermedia: mantener los programas estándar y conectarlos con integraciones a medida.',
    sections: [
      {
        h: 'Cuándo elegir un programa estándar',
        ver: 'balanza',
        corto: ['Trabajas como casi todo tu sector', 'Lo necesitas para mañana', 'Un programa ya lo cubre sin rodeos', 'Las licencias salen a cuenta'],
        list: [
          'Tu proceso es el mismo que el de la mayoría de empresas de tu sector: contabilidad, nóminas, correo, facturación básica.',
          'Necesitas empezar mañana y no hay tiempo para un desarrollo.',
          'El programa cubre lo que necesitas sin que el equipo tenga que dar rodeos ni llevar hojas de cálculo paralelas.',
          'El coste de las licencias es razonable para el tamaño de tu equipo.',
        ],
      },
      {
        h: 'Cuándo compensa el software a medida',
        ver: 'balanza',
        corto: ['Tu forma de trabajar es tu ventaja', 'Alguien copia datos entre programas', 'Las licencias crecen más que tú', 'Quieres un portal o una app con tu marca', 'Quieres controlar dónde están tus datos'],
        list: [
          'Tu forma de trabajar es una ventaja competitiva y no quieres adaptarla a un programa genérico.',
          'Usas varios programas que no se hablan y alguien copia datos de uno a otro.',
          'Las licencias por usuario crecen más rápido que tu negocio.',
          'Quieres ofrecer a tus clientes un portal, una app o un servicio digital con tu marca.',
          'Necesitas que tus datos estén en un sitio que controlas tú.',
        ],
        after: 'Si te reconoces en varios de estos puntos, en nuestro servicio de [desarrollo de software a medida](/servicios/software-a-medida) te contamos cómo es un proyecto paso a paso.',
      },
      {
        h: 'La tercera vía: conectar lo que ya usas',
        ver: 'frases',
        frases: ['Tu web, tu CRM y tu facturación se pasan los datos.', 'Las facturas del correo se leen solas.', 'Un solo panel reúne todos tus programas.'],
        mas: 'Por qué suele ser lo más rentable',
        p: [
          'Entre comprar un programa y desarrollar uno desde cero hay una opción intermedia que suele ser la más rentable: quedarte con los programas que ya funcionan y construir solo lo que falta. Eso puede ser una integración que pasa datos entre tu web, tu CRM y tu facturación, una automatización que lee las facturas que llegan por correo o un panel que reúne los datos de todos los sistemas.',
          'Es lo que hacemos en nuestro servicio de [CRM e integraciones](/servicios/crm-integraciones) y en [automatización con IA](/servicios/automatizacion-ia).',
        ],
      },
      {
        h: 'Preguntas para decidir',
        ver: 'cartas',
        mas: '¿Sigues dudando?',
        ordered: true,
        list: [
          '¿Qué tarea concreta queremos resolver y cuánto tiempo nos cuesta hoy?',
          '¿Hay programas en el mercado que la resuelvan? ¿Los hemos probado con un caso real?',
          '¿Qué tendríamos que cambiar de nuestra forma de trabajar para usarlos?',
          '¿Cuánto pagaremos en licencias dentro de dos o tres años si el equipo crece?',
          '¿Necesitamos que ese programa se conecte con otros? ¿Tiene API?',
        ],
        after: 'Si después de responderlas sigues dudando, en la [videollamada de diagnóstico](/#contacto) te decimos con sinceridad qué opción te conviene, aunque no sea un desarrollo.',
      },
    ],
    faq: [
      { q: '¿El software a medida es siempre más caro?', a: 'La inversión inicial suele ser mayor, pero no pagas licencias por usuario y el programa hace exactamente lo que necesitas. Si un estándar te obliga a mantener hojas de cálculo paralelas o trabajo manual, ese coste también cuenta.' },
      { q: '¿Se puede empezar con un estándar y pasar a medida después?', a: 'Sí, y es frecuente. Lo importante es que el programa estándar permita exportar tus datos para poder migrarlos más adelante.' },
      { q: '¿Qué es un SaaS?', a: 'Software como servicio: un programa que usas por internet pagando una suscripción, sin instalarlo. La mayoría de programas de gestión actuales funcionan así.' },
    ],
  },

  {
    slug: 'como-elegir-empresa-desarrollo-software',
    tone: 'clinica',
    art: 'elegir',
    gancho: 'Diez preguntas para la primera reunión. Háznoslas también a nosotros.',
    title: 'Cómo elegir una empresa de desarrollo de software a medida: 10 preguntas',
    h1: 'Cómo elegir una empresa de desarrollo de software',
    description:
      'Las preguntas que conviene hacer antes de contratar a una empresa de software a medida: propiedad del código, presupuesto, demos, soporte, proyectos reales y protección de datos.',
    lede:
      'Elegir mal al proveedor es la forma más cara de hacer software: proyectos que no se terminan, código que nadie más puede tocar o un sistema que depende de una sola persona. Estas son las preguntas que nosotros haríamos antes de contratar a cualquiera, incluidos nosotros.',
    published: '2026-12-16',
    updated: '2026-12-28',
    services: ['software-a-medida', 'consultoria-cto-externo'],
    answer:
      'Para elegir una empresa de desarrollo de software a medida, pide ver proyectos reales en uso, un presupuesto cerrado con alcance detallado, demos frecuentes durante el desarrollo, la propiedad del código por escrito, tecnologías estándar, soporte tras la entrega y que las cuentas (dominio, servidores, base de datos) estén a tu nombre.',
    sections: [
      {
        h: 'Las 10 preguntas',
        ver: 'cartas',
        copiar: 'Copiar las 10 preguntas',
        ordered: true,
        list: [
          '¿Puedo ver proyectos vuestros que estén funcionando hoy? Mejor que capturas, un sistema en uso o una web pública.',
          '¿El presupuesto es cerrado? ¿Qué incluye exactamente y qué no?',
          '¿Cada cuánto veré avances? Las demos frecuentes evitan sorpresas al final.',
          '¿De quién es el código y cómo me lo entregáis?',
          '¿Qué tecnologías usáis? Si son estándar, otro equipo podrá mantenerlo si un día lo necesitas.',
          '¿A nombre de quién estarán el dominio, los servidores y las cuentas de los servicios?',
          '¿Qué soporte hay después de la entrega y cuánto cuesta el mantenimiento?',
          '¿Quién va a programar mi proyecto? ¿Hablaré con esa persona?',
          '¿Cómo tratáis los datos personales de mis clientes?',
          '¿Qué pasa si quiero cambiar algo a mitad de proyecto?',
        ],
      },
      {
        h: 'Señales de alerta',
        ver: 'filas',
        corto: ['Muy barato y sin alcance escrito', 'Meses sin ver nada funcionando', 'Tecnología que solo ellos conocen', 'Todo a nombre del proveedor', 'Cifras que no puedes comprobar'],
        list: [
          'Un precio muy bajo sin un alcance escrito que lo respalde.',
          'Meses de desarrollo sin ver nada funcionando.',
          'Tecnología propia o poco conocida que solo ese proveedor sabe mantener.',
          'Cuentas y servidores a nombre del proveedor sin un acuerdo para traspasarlos.',
          'Testimonios o cifras de resultados que no se pueden comprobar.',
        ],
      },
      {
        h: 'Cómo respondemos nosotros',
        ver: 'cifras',
        cifras: [
          { n: '2 personas', t: 'Los fundadores. Hablas con quien programa' },
          { n: '2 semanas', t: 'Entre una demo y la siguiente' },
          { n: 'Precio cerrado', t: 'Por escrito, antes de empezar' },
        ],
        mas: 'La respuesta completa',
        proyectos: ['stayra', '4stancias'],
        p: [
          'En XTech Consultant somos un equipo pequeño: los dos fundadores llevan cada proyecto, así que hablas con quien programa. Trabajamos con presupuesto cerrado por escrito, demos cada dos semanas y tecnologías estándar (Next.js, React, PostgreSQL en Supabase). El soporte tras la entrega está incluido.',
          'Nuestros proyectos se pueden ver: [Stayra OS](/proyectos/stayra-os) funciona a diario en un hotel en México y la web de [4 Stancias](/proyectos/4stancias) está publicada en 4stancias.com. Más sobre nosotros en [la página de la empresa](/empresa) y sobre cómo trabajamos en [desarrollo de software a medida](/servicios/software-a-medida).',
        ],
      },
    ],
    faq: [
      { q: '¿Es mejor una empresa grande o un equipo pequeño?', a: 'Depende del proyecto. Un equipo pequeño suele ser más rápido y cercano, y hablas con quien programa; una empresa grande puede asumir proyectos con muchos desarrolladores a la vez. Lo importante es que el equipo tenga experiencia demostrable en proyectos parecidos al tuyo.' },
      { q: '¿Conviene pedir varios presupuestos?', a: 'Sí, pero compáralos con el mismo alcance. Si cada proveedor entiende algo distinto, el más barato puede ser simplemente el que menos incluye.' },
    ],
  },

  {
    slug: 'que-automatizar-primero-pyme',
    tone: 'hotel',
    art: 'automatizar',
    gancho: 'Empieza por una tarea que se repita mucho y tenga reglas claras.',
    title: 'Qué procesos automatizar primero en una pyme (con ejemplos)',
    h1: 'Qué automatizar primero en una pyme',
    description:
      'Cómo elegir el primer proceso a automatizar en tu empresa, ejemplos habituales (facturas, citas, WhatsApp, informes) y los pasos para hacerlo sin cambiar tus programas.',
    lede:
      'Automatizar no consiste en llenar la empresa de robots, sino en quitar a tu equipo las tareas repetitivas que no aportan. El truco está en elegir bien la primera: una que se note desde la primera semana.',
    published: '2026-12-16',
    updated: '2026-12-28',
    services: ['automatizacion-ia', 'analitica-power-bi'],
    answer:
      'El primer proceso a automatizar en una pyme debe repetirse a menudo, seguir reglas claras y consumir tiempo o provocar errores. Los candidatos habituales son registrar facturas de proveedores, confirmar citas, responder preguntas frecuentes por WhatsApp, pasar contactos de la web al CRM y preparar el informe semanal.',
    sections: [
      {
        h: 'Cómo elegir el primer proceso',
        ver: 'puntos',
        puntos: [
          { q: '¿Cada cuánto ocurre?', o: ['Cada mes', 'Cada semana', 'Cada día'] },
          { q: '¿Cuánto tiempo os quita?', o: ['Minutos', 'Una hora', 'Media mañana'] },
          { q: '¿Y si sale mal?', o: ['No pasa nada', 'Hay que rehacerlo', 'Cuesta dinero'] },
        ],
        mas: 'Cómo se puntúa',
        p: ['Haz una lista de las tareas repetitivas de tu equipo y puntúa cada una con tres preguntas:'],
        list: [
          '¿Con qué frecuencia ocurre? Cada día puntúa más que cada mes.',
          '¿Cuánto tiempo lleva cada vez, contando revisiones y correcciones?',
          '¿Qué pasa cuando sale mal? Un error en una factura o una cita perdida cuesta dinero.',
        ],
        after: 'La tarea con mejor puntuación y reglas más claras es tu primera candidata. Deja para después las que tienen muchas excepciones o dependen de decisiones difíciles.',
      },
      {
        h: 'Ejemplos habituales',
        ver: 'filas',
        list: [
          'Facturas de proveedores: llegan por correo, la IA lee los datos y quedan preparadas para revisar en el programa de contabilidad.',
          'Citas y reservas: los clientes reservan por WhatsApp o en la web y reciben recordatorios automáticos para confirmar o cancelar.',
          'Preguntas frecuentes: horarios, precios o estado de un pedido respondidos al momento, con una persona que puede intervenir.',
          'Contactos de la web: cada formulario crea el contacto en el CRM y avisa a la persona adecuada.',
          'Informes: ventas, costes y actividad en un cuadro de mando que se actualiza solo, sin preparar el Excel cada lunes.',
          'Avisos internos: cuando ocurre algo importante (un pago, una cancelación, un stock bajo), el equipo se entera sin buscarlo.',
        ],
      },
      {
        h: 'Los pasos para automatizar',
        ver: 'pasos',
        ordered: true,
        list: [
          'Describe el proceso tal como se hace hoy, con sus excepciones.',
          'Decide qué parte se automatiza y qué parte sigue revisando una persona.',
          'Conecta los programas que ya usas a través de sus APIs o integraciones.',
          'Pruébalo con casos reales antes de dejarlo funcionando solo.',
          'Mide el tiempo que ahorra y elige el siguiente proceso.',
        ],
      },
      {
        h: 'Errores que conviene evitar',
        ver: 'filas',
        corto: ['Automatizar un proceso mal planteado', 'Quitar del todo a la persona', 'Cambiar todos los programas a la vez'],
        list: [
          'Automatizar un proceso que está mal planteado: primero se ordena, después se automatiza.',
          'Quitar del todo a la persona en tareas delicadas: la IA debe dejar lo dudoso para revisión.',
          'Cambiar todos los programas a la vez: casi siempre se puede automatizar sobre lo que ya tienes.',
        ],
        after: 'Si quieres que lo veamos juntos, en el [servicio de automatización e IA](/servicios/automatizacion-ia) te contamos cómo trabajamos.',
      },
    ],
    faq: [
      { q: '¿Cuánto cuesta automatizar un proceso?', a: 'En XTech Consultant la mayoría de proyectos arrancan desde 2.000 €, con presupuesto cerrado antes de empezar.' },
      { q: '¿Cuánto se tarda?', a: 'Una automatización sencilla suele estar funcionando en dos a cuatro semanas.' },
      { q: '¿Necesito cambiar mis programas?', a: 'Normalmente no. Conectamos los que ya usas mediante sus APIs o integraciones.' },
    ],
  },
];
