/**
 * Contenido comercial y de proceso de M&G Websites.
 * Centralizado aquí para mantener coherencia entre todas las páginas.
 */

/** Atributos clave de la portada. */
export const atributosPortada = [
  'Diseño a medida',
  'Trato directo',
  'Tu web es tuya',
] as const;

/** «Tu web es tuya»: compromisos confirmados por M&G. */
export const propiedad = [
  {
    titulo: 'Tu dominio',
    texto: 'El dominio queda registrado a tu nombre y bajo tu control.',
  },
  {
    titulo: 'Tu alojamiento',
    texto: 'Tú decides dónde se aloja la web y conservas siempre el acceso.',
  },
  {
    titulo: 'Tu código',
    texto: 'Te entregamos el código fuente y los archivos del proyecto: son tuyos.',
  },
  {
    titulo: 'Sin permanencia',
    texto: 'Sin cuotas de mantenimiento continuo ni ataduras tras la entrega.',
  },
];

/** Proceso de contratación y desarrollo estructurado en cinco fases. */
export const pasos = [
  {
    titulo: 'Nos cuentas tu negocio',
    resumen: 'Conocemos tu actividad, tus necesidades y qué objetivos persigues.',
    detalle:
      'Empezamos por conocer a fondo tu actividad, qué necesitas resolver con la web, a quién te diriges y con qué canales o materiales cuentas actualmente.',
  },
  {
    titulo: 'Estudiamos el proyecto',
    resumen: 'Analizamos la estructura, el diseño y las funcionalidades adecuadas.',
    detalle:
      'Valoramos qué arquitectura de páginas, enfoque visual y funcionalidades requiere tu caso para cumplir su objetivo sin añadir complejidad innecesaria.',
  },
  {
    titulo: 'Aprobamos la propuesta',
    resumen: 'Presupuesto personalizado con alcance, plazos y condiciones claras.',
    detalle:
      'Te entregamos un presupuesto personalizado que detalla por escrito el alcance, los plazos y las condiciones del servicio. El desarrollo comienza una vez aceptada la propuesta.',
  },
  {
    titulo: 'Diseñamos y desarrollamos',
    resumen: 'Construimos tu web a medida y revisamos contigo los avances.',
    detalle:
      'Planteamos el diseño, organizamos los contenidos y desarrollamos la web a medida, presentándote los avances en las rondas de revisión acordadas.',
  },
  {
    titulo: 'Entregamos tu web',
    resumen: 'Publicación del proyecto y entrega de código, archivos y accesos.',
    detalle:
      'Publicamos la web conforme a lo acordado y te entregamos el código fuente, los archivos del proyecto, la documentación básica y los accesos correspondientes.',
  },
];

/** Condiciones claras del servicio en Cómo trabajamos. */
export const condicionesServicio = {
  materiales: {
    etiqueta: 'Contenidos y materiales',
    titulo: 'Textos, imágenes y recursos del proyecto',
    intro:
      'Partimos del material del que disponga tu negocio y definimos desde el presupuesto cómo completar lo necesario:',
    puntos: [
      'Puedes aportar tus propios textos, logotipos y fotografías del negocio.',
      'En M&G podemos ayudarte a organizar, estructurar y preparar los contenidos según lo acordado en la propuesta.',
      'Si el proyecto requiere sesiones de fotografía profesional, licencias tipográficas o visuales de pago, o servicios externos, se valoran y presupuestan aparte.',
      'Todos los materiales entregados para su uso en la web deben contar con los correspondientes derechos de uso.',
    ],
  },
  revisiones: {
    etiqueta: 'Revisiones',
    titulo: 'Dos rondas de revisión agrupadas',
    intro:
      'Para trabajar con orden y mantener los plazos previstos, el servicio contempla dos rondas de revisión en las que reunimos tus comentarios:',
    rondas: [
      {
        numero: '1.ª ronda',
        foco: 'Estructura, diseño y distribución',
        detalle:
          'Revisamos la organización de cada apartado, la propuesta visual y el reparto de los contenidos antes de cerrar la implementación final.',
      },
      {
        numero: '2.ª ronda',
        foco: 'Ajustes finales antes de publicar',
        detalle:
          'Comprobamos el conjunto terminado y aplicamos las correcciones de detalle previas a la puesta en marcha.',
      },
    ],
    nota:
      'Esta estructura forma parte de las condiciones del servicio. Las rondas adicionales o las modificaciones sobre elementos que ya habían quedado aprobados se valoran y presupuestan aparte.',
  },
  entrega: {
    etiqueta: 'Entrega',
    titulo: 'Qué recibes al finalizar tu proyecto',
    intro:
      'Cuando completamos el trabajo, todo queda en tus manos para que el dominio, el alojamiento y el código estén bajo tu control:',
    puntos: [
      'Web desarrollada y publicada según el alcance acordado.',
      'Código fuente completo y archivos del proyecto.',
      'Accesos correspondientes a tu dominio y alojamiento.',
      'Documentación básica de entrega con la estructura técnica del sitio.',
      'Indicaciones prácticas para gestionar los cambios posteriores que permita la solución desarrollada.',
    ],
  },
  plazos: {
    etiqueta: 'Plazos',
    titulo: 'Calendario adaptado a cada encargo',
    texto:
      'No publicamos plazos fijos generales en un número cerrado de días porque cada web tiene un alcance distinto. Establecemos los tiempos concretos en cada presupuesto teniendo en cuenta la complejidad del proyecto, la disponibilidad y entrega de materiales, y la agilidad en las rondas de revisión.',
  },
};

/** Las tres soluciones principales de M&G Websites. */
export interface Servicio {
  etiqueta: string;
  titulo: string;
  texto: string;
}

export const servicios: Servicio[] = [
  {
    etiqueta: 'Desde cero',
    titulo: 'Web nueva',
    texto:
      'Pensada para negocios que todavía no tienen página web y quieren construir su presencia digital desde cero, con una estructura propia que explique su actividad y facilite el contacto.',
  },
  {
    etiqueta: 'Evolución',
    titulo: 'Rediseño web',
    texto:
      'Orientada a negocios que ya tienen una web, pero necesitan mejorar su diseño visual, reorganizar su estructura, actualizar los contenidos o hacer más cómoda la experiencia de navegación.',
  },
  {
    etiqueta: 'Formato directo',
    titulo: 'Web de una sola página',
    texto:
      'Una solución para negocios que quieren presentar toda su información esencial en una única página, de forma organizada, clara y directa.',
  },
];

/** Categorías visuales de elementos que puede incluir una web según el proyecto. */
export interface CategoriaIncluida {
  clave: 'negocio' | 'contacto' | 'adicionales';
  titulo: string;
  descripcion: string;
  elementos: string[];
}

export const categoriasIncluidas: CategoriaIncluida[] = [
  {
    clave: 'negocio',
    titulo: 'Información del negocio',
    descripcion: 'Todo lo necesario para que quien entre entienda tu actividad de un vistazo.',
    elementos: [
      'Servicios y productos',
      'Ubicación y cómo llegar',
      'Horarios de atención',
      'Fotografías del negocio',
      'Datos de contacto visibles',
    ],
  },
  {
    clave: 'contacto',
    titulo: 'Herramientas de contacto',
    descripcion: 'Vías claras para que tus clientes te escriban o pidan información sin trabas.',
    elementos: [
      'Formularios adaptados a tu actividad',
      'Enlaces directos a WhatsApp',
      'Contacto por correo electrónico',
    ],
  },
  {
    clave: 'adicionales',
    titulo: 'Funcionalidades adicionales',
    descripcion: 'Recursos específicos cuando el funcionamiento de tu negocio lo requiere.',
    elementos: [
      'Reservas (enlazadas o integradas)',
      'Galerías de trabajos o espacios',
      'Integraciones con servicios externos',
      'Enlaces a reseñas verificadas',
    ],
  },
];

/** Lista plana mantenida por compatibilidad con plantillas internas retiradas. */
export const elementosOpcionales = categoriasIncluidas.flatMap((c) => c.elementos);

/** Pilares de calidad técnica aplicados al desarrollo. */
export interface PilarCalidad {
  clave: 'responsive' | 'rendimiento' | 'seo' | 'metadatos' | 'accesibilidad';
  titulo: string;
  texto: string;
}

export const calidadTecnica: PilarCalidad[] = [
  {
    clave: 'responsive',
    titulo: 'Móviles, tablets y ordenadores',
    texto: 'Diseño adaptado a cada tamaño de pantalla para leer y contactar con comodidad.',
  },
  {
    clave: 'rendimiento',
    titulo: 'Imágenes y rendimiento',
    texto: 'Recursos gráficos optimizados y carga ligera para no hacer esperar a quien visita.',
  },
  {
    clave: 'seo',
    titulo: 'Estructura SEO básica',
    texto: 'Arquitectura limpia y ordenada que facilita a los buscadores rastrear el sitio.',
  },
  {
    clave: 'metadatos',
    titulo: 'Títulos, metadescripciones y encabezados',
    texto: 'Jerarquía clara en cada página para describir bien tu actividad y tus servicios.',
  },
  {
    clave: 'accesibilidad',
    titulo: 'Navegación clara y accesible',
    texto: 'Recorridos comprensibles, buen contraste visual y manejo cómodo con teclado o pantalla táctil.',
  },
];

/** Los tres bloques de «Sobre nosotros» (sin fotografías personales ni de stock). */
export const sobreNosotros = [
  {
    num: '01',
    titulo: 'Quién está detrás de M&G',
    texto:
      'M&G Websites es un estudio de diseño y desarrollo web con base en Guadalajara, orientado a negocios de diferentes sectores que buscan una presencia digital cuidada, honesta y bien construida.',
  },
  {
    num: '02',
    titulo: 'Nuestra forma de entender el diseño',
    texto:
      'Cada negocio tiene prioridades y clientes distintos, por lo que no trabajamos con una solución visual cerrada para todos. Adaptamos el diseño, la estructura y las funcionalidades a lo que pide cada proyecto.',
  },
  {
    num: '03',
    titulo: 'Trato directo',
    texto:
      'Hablas directamente con las personas que diseñan y desarrollan tu web, sin intermediarios comerciales. Y al terminar, el proyecto se entrega bajo tu control: tu dominio, tu alojamiento y tu código.',
  },
];

/** Los 9 factores que influyen en el presupuesto (sin precios publicados). */
export interface FactorPresupuesto {
  titulo: string;
  texto: string;
}

export const factoresPresupuesto: FactorPresupuesto[] = [
  {
    titulo: 'Número de páginas y secciones',
    texto:
      'No implica el mismo trabajo resolver la web en una sola página con tres o cuatro bloques claros que estructurar, diseñar y maquetar varias páginas independientes para distintas áreas del negocio.',
  },
  {
    titulo: 'Diseño',
    texto:
      'Si tu negocio ya cuenta con una identidad visual definida, partimos de ella; si hay que plantear desde cero la dirección visual y composiciones muy distintas entre apartados, la dedicación es mayor.',
  },
  {
    titulo: 'Textos y fotos',
    texto:
      'Entregar los textos redactados y las imágenes listas permite pasar antes a maquetar. Si hay que organizar información dispersa o preparar contenidos, se contempla en el estudio previo.',
  },
  {
    titulo: 'Idiomas',
    texto:
      'Una web en un solo idioma trabaja sobre una única estructura. Añadir otros idiomas requiere adaptar la navegación, encajar textos de distinta longitud, configurar metadatos y revisar cada versión.',
  },
  {
    titulo: 'Funciones',
    texto:
      'Una web informativa con navegación clara y contacto directo es más ágil de construir que incorporar formularios con lógica específica, filtros, buscadores o apartados interactivos a medida.',
  },
  {
    titulo: 'Integraciones',
    texto:
      'Conectar servicios externos dentro de la propia página exige configuración técnica y pruebas que no son necesarias cuando basta con un enlace directo hacia la herramienta que ya usas.',
  },
  {
    titulo: 'Revisiones',
    texto:
      'Incluimos dos rondas de revisión agrupadas para avanzar con foco. Solicitar rondas adicionales o replantear bloques que ya estaban aprobados supone dedicación extra.',
  },
  {
    titulo: 'Publicación',
    texto:
      'Subir la web a un entorno que ya tienes preparado es más directo que configurar por primera vez dominio, registros DNS, certificados de seguridad y puesta en marcha en tu proveedor.',
  },
  {
    titulo: 'Entrega',
    texto:
      'Siempre entregamos el código final y documentación básica. Si necesitas preparar un traspaso específico para otro equipo técnico o formación adicional, lo contemplamos al definir el alcance.',
  },
];

/** Diferencia entre enlazar una herramienta externa e integrarla en la web. */
export const enlaceVsIntegracion = {
  enlace: {
    titulo: 'Enlace básico a una herramienta que ya usas',
    texto:
      'Un botón o enlace lleva al visitante directamente al canal externo: abrir una conversación de WhatsApp, ver cómo llegar en mapas, visitar un perfil en redes o entrar en la página externa de tu sistema de reservas.',
    implicacion:
      'Es directo, estable, no depende de scripts externos dentro de tu página y apenas añade trabajo técnico.',
  },
  integracion: {
    titulo: 'Integración configurada y probada dentro de la web',
    texto:
      'La herramienta funciona incrustada o conectada en la propia web: por ejemplo, un calendario de reservas integrado en la página, un formulario conectado a un servicio de envío o gestión, o módulos interactivos de terceros.',
    implicacion:
      'Requiere configurar cuentas y permisos, cuidar que encaje en escritorio y móvil, revisar si el proveedor externo introduce cookies o requisitos de privacidad y probar todos los casos de error.',
  },
};

/** Separación entre el presupuesto de desarrollo y los gastos externos del cliente. */
export const desarrolloVsExternos = {
  desarrollo: {
    titulo: 'Qué cubre nuestro presupuesto',
    texto:
      'El estudio del proyecto, la estructura, el diseño, el desarrollo a medida, las dos rondas de revisión agrupadas, la publicación acordada y la entrega del código con su documentación básica. Es un presupuesto por proyecto, sin cuotas de mantenimiento continuo.',
  },
  externos: {
    titulo: 'Qué son costes externos (ajenos al desarrollo)',
    texto:
      'El registro y renovación del dominio, el alojamiento web (si el proveedor elegido es de pago), posibles fotografías profesionales o licencias de pago y las cuentas de herramientas externas que decidas usar. Se contratan a tu nombre o se presupuestan de forma separada para que conserves el control.',
  },
};

export interface Pregunta {
  pregunta: string;
  respuesta: string;
  /** Si la respuesta aún no está confirmada (solo para páginas en borrador). */
  pendiente?: import('./pendientes').PendienteId;
}

export const faq: Pregunta[] = [
  {
    pregunta: '¿Cuánto cuesta una web?',
    respuesta:
      'Depende del trabajo que requiera tu caso. No publicamos tarifas cerradas: estudiamos páginas, contenidos, funciones, integraciones y puesta en marcha, y te enviamos un presupuesto desglosado.',
  },
  {
    pregunta: '¿Qué ocurre después de solicitar un presupuesto?',
    respuesta:
      'Leemos tu solicitud y, si necesitamos concretar algún punto, te escribimos por correo electrónico. Con la información clara, preparamos una propuesta personalizada con el alcance, los plazos y las condiciones, sin compromiso.',
  },
  {
    pregunta: '¿Qué necesito aportar para comenzar el proyecto?',
    respuesta:
      'Una vez aceptada la propuesta, partimos de la información esencial de tu negocio, tu logotipo o identidad visual si ya dispones de ella, y los textos o fotografías que quieras utilizar. Antes de empezar te indicamos con claridad qué necesitamos según tu caso.',
  },
  {
    pregunta: '¿El dominio y el alojamiento son míos?',
    respuesta:
      'Sí. Son servicios independientes del desarrollo que se contratan a tu nombre para que mantengas siempre la titularidad y el acceso directo.',
  },
  {
    pregunta: '¿Puedo utilizar mi dominio actual?',
    respuesta:
      'Sí. Si ya tienes un dominio registrado, podemos conectar en él la nueva web en el momento de publicarla, manteniendo tu titularidad y tus accesos.',
  },
  {
    pregunta: '¿Recibo el código de mi web?',
    respuesta:
      'Sí. Al finalizar te entregamos el código fuente y los archivos del proyecto junto con una documentación básica, de modo que nunca quedes atado a nosotros.',
  },
  {
    pregunta: '¿Mi web estará adaptada a móviles?',
    respuesta:
      'Sí. Desarrollamos y comprobamos cada web para que se lea y se utilice con comodidad en móviles, tablets y ordenadores, priorizando la claridad y el acceso rápido al contacto.',
  },
  {
    pregunta: '¿Tengo que contratar mantenimiento con vosotros?',
    respuesta:
      'No ofrecemos mantenimiento continuo. Si surge un problema puntual o necesitas ayuda más adelante, podemos valorar una intervención independiente y presupuestarla antes de hacerla.',
  },
  {
    pregunta: '¿Puedo solicitar cambios después de publicar mi web?',
    respuesta:
      'Sí. Con la entrega te indicamos qué ajustes básicos permite gestionar directamente la solución desarrollada y, si más adelante quieres añadir secciones o modificar la web, lo valoramos como un encargo puntual.',
  },
  {
    pregunta: '¿Para qué tipo de negocios trabajáis?',
    respuesta:
      'Para negocios de cualquier sector. Nos adaptamos a la actividad de cada cliente para que su web explique con claridad qué ofrece y cómo contactarle.',
  },
  {
    pregunta: '¿Es lo mismo poner un enlace a reservas o WhatsApp que integrarlo en la web?',
    respuesta:
      'No. Un enlace abre la herramienta externa que ya utilizas y es muy sencillo de incluir; integrarla dentro de la propia página requiere configurarla, adaptarla a móvil y probarla, por lo que se valora aparte en el estudio.',
  },
  {
    pregunta: '¿Cuánto se tarda en tener la web?',
    respuesta:
      'Varía según la envergadura de cada web, la entrega de materiales y los tiempos de revisión. Al enviarte la propuesta te indicamos el plazo estimado para tu proyecto.',
  },
  {
    pregunta: '¿Quién prepara los textos y las fotos?',
    respuesta:
      'Puedes aportarlos tú o contar con nuestra ayuda para estructurarlos y prepararlos según lo acordado en el presupuesto, siempre empleando materiales con derechos de uso.',
  },
];
