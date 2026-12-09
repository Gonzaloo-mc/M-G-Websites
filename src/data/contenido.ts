/**
 * Contenido de trabajo (BORRADOR). Todo es revisable.
 * Centralizado aquí para editarlo sin tocar el diseño.
 */

/** «Tu web es tuya»: compromisos confirmados por M&G. */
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
    texto: 'Sin cuotas de mantenimiento continuo ni ataduras tras la entrega.',
  },
];

/** Proceso. Los detalles marcados como pendientes se confirman más adelante. */
export const pasos = [
  {
    titulo: 'Nos cuentas tu negocio',
    resumen: 'Qué haces, a quién te diriges y qué necesitas de tu web.',
    detalle:
      'Empezamos por entender tu negocio: qué ofreces, cómo te contactan hoy tus clientes y qué materiales tienes ya (horarios, ubicación, servicios o canales actuales).',
  },
  {
    titulo: 'Estudiamos el proyecto',
    resumen: 'Te enviamos un presupuesto personalizado, sin paquetes cerrados.',
    detalle:
      'Analizamos el alcance real y te proponemos un presupuesto a medida que detalla qué incluye y qué queda fuera. Sin compromiso.',
  },
  {
    titulo: 'Diseñamos y construimos',
    resumen: 'Con tu opinión en cada etapa acordada.',
    detalle:
      'Organizamos el contenido, definimos el diseño y construimos la web. Te enseñamos avances en los puntos acordados para revisarlos antes de cerrar.',
  },
  {
    titulo: 'Te entregamos tu web',
    resumen: 'Lista para tu dominio y alojamiento, con el código en tus manos.',
    detalle:
      'Dejamos la web funcionando conforme a lo acordado en tu dominio y alojamiento, y te entregamos el código.',
  },
];

/** Servicios (PENDIENTE de validar versión final por M&G). */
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
  'Enlace a tus reseñas en Google Maps u otra plataforma',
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
      'Entregar los textos redactados y las imágenes listas permite ir directos a maquetar. Si la información está dispersa y hay que ordenarla, ajustar textos o preparar material gráfico, se valora en el estudio previo.',
  },
  {
    titulo: 'Idiomas',
    texto:
      'Una web en un solo idioma trabaja sobre una única estructura. Añadir otros idiomas requiere adaptar la navegación, encajar textos de distinta longitud, configurar metadatos y revisar cada versión.',
  },
  {
    titulo: 'Funciones',
    texto:
      'Una web informativa con navegación clara y contacto directo es más rápida de construir que incorporar formularios con lógica específica, filtros, buscadores o apartados interactivos a medida.',
  },
  {
    titulo: 'Integraciones',
    texto:
      'Conectar servicios externos dentro de la propia página exige configuración técnica y pruebas que no son necesarias cuando basta con un enlace directo hacia la herramienta que ya usas.',
  },
  {
    titulo: 'Revisiones',
    texto:
      'Agrupar los comentarios en las fases acordadas mantiene el proyecto enfocado. Ampliar rondas de cambios o replantear bloques que ya estaban aprobados supone tiempo adicional de trabajo.',
  },
  {
    titulo: 'Publicación',
    texto:
      'Subir la web a un entorno que ya tienes listo es más directo que configurar por primera vez dominio, registros DNS, certificados de seguridad y puesta en marcha en tu proveedor.',
  },
  {
    titulo: 'Entrega',
    texto:
      'Siempre entregamos el código final para que sea tuyo. Si además necesitas preparar el traspaso o documentación específica para otra persona o equipo técnico, lo contemplamos al definir el alcance.',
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
      'El trabajo de estudio, estructura, diseño, desarrollo, revisión acordada, apoyo en la publicación según lo pactado y entrega del código final conforme a lo acordado. Es un presupuesto por proyecto, sin cuotas de mantenimiento continuo.',
  },
  externos: {
    titulo: 'Qué son costes externos (ajenos al desarrollo)',
    texto:
      'El registro y renovación del dominio, el alojamiento web (si el proveedor elegido es de pago) y las cuentas o licencias de herramientas externas que decidas usar (correo profesional, plataforma de reservas, servicios de terceros). Los contratas y abonas directamente a tu nombre para conservar siempre el control.',
  },
};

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
      'Depende del trabajo que requiera tu caso. No publicamos tarifas cerradas: estudiamos páginas, contenidos, funciones, integraciones y puesta en marcha, y te enviamos un presupuesto desglosado.',
  },
  {
    pregunta: '¿El dominio y el alojamiento son míos?',
    respuesta:
      'Sí. Son costes externos independientes del desarrollo que se contratan a tu nombre para que mantengas siempre la titularidad y el acceso.',
  },
  {
    pregunta: '¿Recibo el código de mi web?',
    respuesta: 'Sí, te entregamos el código de tu web.',
    pendiente: 'traspaso',
  },
  {
    pregunta: '¿Tengo que contratar mantenimiento con vosotros?',
    respuesta:
      'No ofrecemos mantenimiento continuo. Si surge un problema puntual o necesitas un cambio después de la entrega, podemos valorar una intervención y presupuestarla antes de realizarla.',
  },
  {
    pregunta: '¿Para qué tipo de negocios trabajáis?',
    respuesta:
      'Para negocios de cualquier sector. Lo importante es que tu web explique bien lo que ofreces y cómo contactarte.',
  },
  {
    pregunta: '¿Es lo mismo poner un enlace a reservas o WhatsApp que integrarlo en la web?',
    respuesta:
      'No. Un enlace abre la herramienta externa que ya utilizas y es muy sencillo de incluir; integrarla dentro de la propia página requiere configurarla, adaptarla a móvil y probarla, por lo que se valora aparte en el estudio.',
  },
  {
    pregunta: '¿Cuánto se tarda en tener la web?',
    respuesta: 'Depende del alcance del proyecto; te lo indicaremos al preparar el presupuesto.',
    pendiente: 'plazos',
  },
  {
    pregunta: '¿Quién prepara los textos y las fotos?',
    respuesta: 'Lo concretamos contigo al estudiar el proyecto según el material del que ya dispongas.',
    pendiente: 'contenidosCliente',
  },
];
