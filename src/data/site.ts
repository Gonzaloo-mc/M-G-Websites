/**
 * Datos generales del sitio.
 * Los valores `null` son PENDIENTES: la web muestra un aviso en su lugar
 * y nunca un dato inventado ni un botón que no funcione.
 */
export const site = {
  nombre: 'M&G Websites',
  descripcion:
    'Diseñamos webs claras para negocios de cualquier sector, empezando por Guadalajara. Presupuesto personalizado tras estudiar cada proyecto.',
  ciudad: 'Guadalajara',
  idioma: 'es-ES',
  equipo: ['Gonzalo', 'Mauro'],

  /** Versión de trabajo: muestra la franja de borrador y añade noindex. */
  borrador: true,

  contacto: {
    /** Correo profesional: será el contacto inicial. PENDIENTE. */
    email: null as string | null,
    /** PENDIENTE (no se muestra hasta que se decida). */
    telefono: null as string | null,
    /** PENDIENTE. */
    whatsapp: null as string | null,
  },
};

export const nav = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/como-trabajamos/', label: 'Cómo trabajamos' },
  { href: '/sobre-nosotros/', label: 'Sobre nosotros' },
] as const;

export const cta = { href: '/contacto/', label: 'Pide presupuesto' } as const;
