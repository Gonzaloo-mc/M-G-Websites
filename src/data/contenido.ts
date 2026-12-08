/**
 * Contenido de trabajo (BORRADOR). Todo es revisable.
 * Centralizado aquí para editarlo sin tocar el diseño.
 */

/** «Tu web es tuya»: compromisos ya confirmados por M&G. */
export const propiedad = [
  {
    titulo: 'Tu dominio',
    texto: 'El dominio queda a tu nombre y bajo tu control.',
  },
  {
    titulo: 'Tu alojamiento',
    texto: 'Tú decides dónde se aloja la web y conservas el acceso.',
  },
  {
    titulo: 'Tu código',
    texto: 'Te entregamos el código de tu web: es tuyo.',
  },
  {
    titulo: 'Sin permanencia',
    texto: 'No tienes que contratar mantenimiento con nosotros.',
  },
];

/** Proceso. Los detalles marcados como pendientes se confirman más adelante. */
export const pasos = [
  {
    titulo: 'Nos cuentas tu negocio',
    resumen: 'Qué haces, a quién te diriges y qué necesitas de tu web.',
    detalle:
      'Empezamos por entender tu negocio: qué ofreces, cómo te contactan hoy tus clientes y qué información tienes ya repartida (web, redes, fichas en mapas…).',
  },
  {
    titulo: 'Estudiamos el proyecto',
    resumen: 'Te enviamos un presupuesto personalizado, sin paquetes cerrados.',
    detalle:
      'Analizamos lo que necesitas y te proponemos un presupuesto a medida, explicando qué incluye. Sin compromiso.',
  },
  {
    titulo: 'Diseñamos y construimos',
    resumen: 'Con tu opinión en cada etapa importante.',
    detalle:
      'Organizamos el contenido, definimos el diseño y construimos la web. Te enseñamos avances para que puedas opinar antes de terminar.',
  },
  {
    titulo: 'Te entregamos tu web',
    resumen: 'Lista para tu dominio y alojamiento, con el código en tus manos.',
    detalle:
      'Dejamos la web lista en tu dominio y alojamiento y te entregamos el código. A partir de ahí, decides tú cómo seguir.',
  },
];

/** Servicios (PENDIENTE de validar por M&G). */
export const servicios = [
  {
    titulo: 'Web nueva para tu negocio',
    texto:
      'Una web diseñada desde cero que explica qué ofreces y facilita que te contacten.',
  },
  {
    titulo: 'Rediseño de tu web actual',
    texto:
      'Partimos de lo que ya tienes y lo reorganizamos para que se entienda y funcione mejor, también en móvil.',
  },
  {
    titulo: 'Web de una sola página',
    texto:
      'Toda la información esencial de tu negocio en una página clara y directa.',
  },
];

/** Elementos que puede incluir una web, según el negocio. Ninguno es obligatorio. */
export const elementosOpcionales = [
  'Servicios o lo que ofreces',
  'Ubicación y cómo llegar',
  'Horarios',
  'Teléfono',
  'Correo',
  'WhatsApp',
  'Enlaces a tus redes',
  'Enlace al sistema de reservas que ya utilices',
];

/** Qué influye en el presupuesto (sin precios publicados). */
export const factoresPresupuesto = [
  'Cuántas páginas o secciones necesita tu web.',
  'Qué contenido hay que preparar u organizar.',
  'Qué funciones necesitas (por ejemplo, enlazar el sistema de reservas que ya usas).',
  'Si partimos de una web existente o empezamos de cero.',
];

export interface Pregunta {
  pregunta: string;
  respuesta: string;
  /** Si la respuesta aún no está confirmada. */
  pendiente?: import('./pendientes').PendienteId;
}

export const faq: Pregunta[] = [
  {
    pregunta: '¿Cuánto cuesta una web?',
    respuesta:
      'Depende de lo que necesite tu negocio. No trabajamos con paquetes cerrados: estudiamos cada proyecto y te enviamos un presupuesto personalizado.',
  },
  {
    pregunta: '¿El dominio y el alojamiento son míos?',
    respuesta: 'Sí. Tú mantienes el control de tu dominio y de tu alojamiento.',
  },
  {
    pregunta: '¿Recibo el código de mi web?',
    respuesta: 'Sí, te entregamos el código de tu web.',
    pendiente: 'traspaso',
  },
  {
    pregunta: '¿Tengo que contratar mantenimiento con vosotros?',
    respuesta: 'No. No es obligatorio contratar mantenimiento con nosotros.',
  },
  {
    pregunta: '¿Para qué tipo de negocios trabajáis?',
    respuesta:
      'Para negocios de cualquier sector. Lo importante es que tu web explique bien lo que ofreces y cómo contactarte.',
  },
  {
    pregunta: '¿Trabajáis solo en Guadalajara?',
    respuesta: 'Empezamos por Guadalajara.',
    pendiente: 'zona',
  },
  {
    pregunta: '¿Puedo incluir WhatsApp, redes o mi sistema de reservas?',
    respuesta:
      'Sí, si encajan con tu negocio. Incluimos las formas de contacto que ya uses; ninguna es obligatoria.',
  },
  {
    pregunta: '¿Cuánto se tarda en tener la web?',
    respuesta: 'Depende del proyecto; te lo indicaremos en el presupuesto.',
    pendiente: 'plazos',
  },
  {
    pregunta: '¿Quién prepara los textos y las fotos?',
    respuesta: 'Lo vemos contigo al estudiar el proyecto.',
    pendiente: 'contenidosCliente',
  },
];
