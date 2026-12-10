/**
 * Datos generales del sitio.
 * Los valores `null` son PENDIENTES: la web muestra un aviso en su lugar
 * y nunca un dato inventado ni un botón que no funcione.
 */
export const site = {
  nombre: 'M&G Websites',
  descripcion:
    'Estudio de diseño y desarrollo web a medida para negocios de cualquier sector. Presupuesto personalizado tras estudiar cada proyecto.',
  idioma: 'es-ES',

  /** Control interno contra indexación/publicación accidental mientras haya pendientes. */
  borrador: true,

  contacto: {
    /** Correo profesional confirmado y asunto editable para borradores de presupuesto. */
    email: 'mgwebsites.contact@gmail.com' as string | null,
    asuntoPresupuesto: 'Solicitud de presupuesto para una web',
    /** PENDIENTE (no se muestra hasta que se decida). */
    telefono: null as string | null,
    /** PENDIENTE. */
    whatsapp: null as string | null,
  },
};

export const nav = [
  { href: '/#que-hacemos', label: 'Servicios' },
  { href: '/como-trabajamos/', label: 'Cómo trabajamos' },
  { href: '/#sobre-nosotros', label: 'Sobre nosotros' },
] as const;

export const cta = { href: '/contacto/', label: 'Pedir presupuesto' } as const;
