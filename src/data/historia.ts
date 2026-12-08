/** Estados del navegador conceptual (ver components/story/BrowserMock.astro). */
export type EstadoMock = 'disperso' | 'orden' | 'personalidad' | 'claridad' | 'movil';

/**
 * Storyboard de Inicio (BORRADOR · Fase 1).
 * Número de escenas, posición del navegador y transiciones: abiertos hasta
 * revisar esta versión estática. Los textos son de trabajo.
 */
export interface Escena {
  id: string;
  estado: EstadoMock;
  titulo: string;
  texto: string;
  /** Descripción equivalente de la ilustración para lectores de pantalla. */
  descripcion: string;
}

export const escenas: Escena[] = [
  {
    id: 'escena-dispersa',
    estado: 'disperso',
    titulo: 'La información está, pero cuesta encontrarla',
    texto:
      'Tu negocio ya está en internet: una web, un perfil en redes, una ficha en mapas. Pero lo importante queda repartido, sin orden claro, y quien te busca tiene que reconstruirlo.',
    descripcion:
      'Ejemplo conceptual de la web actual de un negocio: el nombre aparece pequeño, hay un bloque largo de texto y la forma de contactar queda al final de la página. Alrededor flotan un perfil en redes, una ficha en mapas y un mensaje que pregunta dónde ver lo que ofrece el negocio.',
  },
  {
    id: 'escena-orden',
    estado: 'orden',
    titulo: 'Reunimos y ordenamos lo que ya tienes',
    texto:
      'Juntamos en un solo sitio lo que hoy está repartido y decidimos qué va primero: quién eres, qué ofreces, dónde y cuándo encontrarte y cómo dar el siguiente paso.',
    descripcion:
      'La misma información, ahora dentro de una estructura en gris: cabecera con el nombre, una frase que explica lo que ofrece el negocio, tres servicios, ubicación y horario, y un bloque de contacto.',
  },
  {
    id: 'escena-personalidad',
    estado: 'personalidad',
    titulo: 'Le damos personalidad',
    texto:
      'Colores, tipografía e imágenes acordes con tu negocio, partiendo de la identidad que ya tienes. No hace falta cambiar tu logotipo: se trata de que la web se parezca a ti.',
    descripcion:
      'La estructura recibe colores, tipografía e imágenes propias. El nombre del negocio se mantiene, compuesto con una tipografía con carácter.',
  },
  {
    id: 'escena-claridad',
    estado: 'claridad',
    titulo: 'Se entiende qué ofreces y cómo contactar',
    texto:
      'La misma información, ahora clara: lo que ofreces está a la vista y el siguiente paso, siempre a mano. Teléfono, correo, WhatsApp, redes o el sistema de reservas que ya uses: incluimos los que encajen con tu negocio. Ninguno es obligatorio.',
    descripcion:
      'La web terminada con tres anotaciones: qué ofrece el negocio, a primera vista; dónde y cuándo encontrarlo; y varias formas de contacto, según el negocio.',
  },
  {
    id: 'escena-movil',
    estado: 'movil',
    titulo: 'Y en el móvil, todo a mano',
    texto:
      'Lo esencial y las formas de contactar aparecen enseguida, sin tener que buscarlas. Quien te visita elige cómo dar el siguiente paso.',
    descripcion:
      'La misma web en un móvil: el nombre, la frase principal y un bloque con varias formas de contacto con el mismo peso visual aparecen en la primera pantalla; debajo, ubicación, horario y servicios.',
  },
];
