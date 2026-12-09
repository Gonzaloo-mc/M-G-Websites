/**
 * Registro central de datos PENDIENTES.
 *
 * Todo lo que no está confirmado por M&G Websites se declara aquí
 * y se muestra en la web con el componente <Pendiente id="..." />.
 * `npm run check:pendientes` imprime esta lista y dónde se usa cada uno.
 *
 * Regla: no inventar clientes, reseñas, precios, datos fiscales ni contactos no aprobados.
 */
export const pendientes = {
  // Contacto
  telefono: { area: 'Contacto', texto: 'Número profesional y decidir si se muestra en la web' },
  whatsapp: { area: 'Contacto', texto: 'WhatsApp: decidir si se ofrece y con qué número' },
  formulario: { area: 'Contacto', texto: 'Formulario de presupuesto: campos y servicio de envío' },

  // Marca
  colores: { area: 'Marca', texto: 'Colores exactos de la marca (ahora: muestreados del logo)' },
  tipografia: { area: 'Marca', texto: 'Tipografía definitiva (ahora: Jost local, candidata)' },
  logoVector: {
    area: 'Marca',
    texto: 'SVG limpio del logo (los SVG actuales son trazados automáticos de ~1 MB)',
  },
  erratasLogo: { area: 'Marca', texto: 'Errata «</ll>» en el logo rectangular (debería ser «</li>»)' },

  // Contenido
  textos: { area: 'Contenido', texto: 'Textos finales (los actuales son borradores de trabajo)' },
  servicios: { area: 'Contenido', texto: 'Lista definitiva de servicios' },
  proyectos: {
    area: 'Contenido',
    texto: 'Proyectos o conceptos aprobados (página oculta al público en src/pages/_proyectos)',
  },
  plazos: { area: 'Contenido', texto: 'Plazos orientativos de un proyecto' },
  revisiones: { area: 'Contenido', texto: 'Criterio sobre rondas de revisión incluidas' },
  contenidosCliente: { area: 'Contenido', texto: 'Criterio sobre textos y fotos del negocio cliente' },
  traspaso: { area: 'Contenido', texto: 'Cómo se entrega el código y la documentación al cliente' },

  // Legal y publicación
  datosLegales: {
    area: 'Legal',
    texto: 'Nombre o razón social del titular, NIF y domicilio completo (LSSI-CE y RGPD)',
  },
  privacidad: {
    area: 'Legal',
    texto: 'Validación final de privacidad: proveedor de alojamiento, plazos de conservación y proveedor de correo',
  },
  cookiesTerceros: {
    area: 'Legal',
    texto: 'Comprobar en el servidor definitivo que ni alojamiento, CDN ni futuros formularios instalen cookies o conexiones a terceros sin declararlo',
  },
  dominio: { area: 'Publicación', texto: 'Dominio y proveedor de alojamiento definitivos de M&G Websites' },
  ogImage: { area: 'Publicación', texto: 'Imagen para compartir en redes (Open Graph)' },
} as const satisfies Record<string, { area: string; texto: string }>;

export type PendienteId = keyof typeof pendientes;
