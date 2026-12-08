/**
 * Registro central de datos PENDIENTES.
 *
 * Todo lo que no está confirmado por Gonzalo y Mauro se declara aquí
 * y se muestra en la web con el componente <Pendiente id="..." />.
 * `npm run check:pendientes` imprime esta lista y dónde se usa cada uno.
 *
 * Regla: no inventar clientes, reseñas, precios ni datos de contacto.
 */
export const pendientes = {
  // Contacto
  email: { area: 'Contacto', texto: 'Correo profesional (será el contacto inicial)' },
  telefono: { area: 'Contacto', texto: 'Número profesional y si se muestra en la web' },
  whatsapp: { area: 'Contacto', texto: 'WhatsApp: decidir si se ofrece y con qué número' },
  formulario: { area: 'Contacto', texto: 'Formulario de presupuesto: campos y servicio de envío' },

  // Marca
  colores: { area: 'Marca', texto: 'Colores exactos de la marca (ahora: muestreados del logo)' },
  tipografia: { area: 'Marca', texto: 'Tipografía definitiva (ahora: Jost, candidata)' },
  logoVector: {
    area: 'Marca',
    texto: 'SVG limpio del logo (los SVG actuales son trazados automáticos de ~1 MB)',
  },
  erratasLogo: { area: 'Marca', texto: 'Errata «</ll>» en el logo rectangular (debería ser «</li>»)' },

  // Contenido
  textos: { area: 'Contenido', texto: 'Textos finales (todos los actuales son borradores de trabajo)' },
  servicios: { area: 'Contenido', texto: 'Lista definitiva de servicios' },
  proyectos: { area: 'Contenido', texto: 'Conceptos de diseño o proyectos reales para mostrar' },
  fotosEquipo: { area: 'Contenido', texto: 'Fotos de Gonzalo y Mauro' },
  bioGonzalo: { area: 'Contenido', texto: 'Presentación de Gonzalo (rol, trayectoria)' },
  bioMauro: { area: 'Contenido', texto: 'Presentación de Mauro (rol, trayectoria)' },
  plazos: { area: 'Contenido', texto: 'Plazos orientativos de un proyecto' },
  revisiones: { area: 'Contenido', texto: 'Cuántas rondas de revisión incluye un proyecto' },
  zona: { area: 'Contenido', texto: '¿Trabajáis también a distancia o fuera de Guadalajara?' },
  contenidosCliente: { area: 'Contenido', texto: '¿Quién aporta textos y fotos del negocio cliente?' },
  traspaso: { area: 'Contenido', texto: 'Cómo se entrega el código y la documentación al cliente' },

  // Legal y publicación
  datosLegales: { area: 'Legal', texto: 'Titular, NIF y domicilio para el Aviso legal (LSSI)' },
  privacidad: { area: 'Legal', texto: 'Política de privacidad (necesaria cuando haya formulario o correo)' },
  dominio: { area: 'Publicación', texto: 'Dominio y alojamiento de la web de M&G' },
  ogImage: { area: 'Publicación', texto: 'Imagen para compartir en redes (Open Graph)' },
} as const satisfies Record<string, { area: string; texto: string }>;

export type PendienteId = keyof typeof pendientes;
