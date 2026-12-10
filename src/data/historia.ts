/** Estados de las viñetas conceptuales (ver components/story/BrowserMock.astro). */
export type EstadoMock = 'disperso' | 'orden' | 'personalidad' | 'claridad' | 'terminada';

/**
 * Storyboard de Inicio (versión estática, sin animación ligada al scroll).
 * Cada escena se apoya en un titular y una frase breve; la ilustración muestra
 * el cambio visual sin repetir explicaciones dentro de la maqueta.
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
    titulo: 'Tu negocio ya tiene algo que merece ser visto.',
    texto:
      'Lo que haces, tu horario y cómo encontrarte ya existen. La cuestión es que tu cliente no tenga que buscarlos por separado.',
    descripcion:
      'Materiales sueltos y cuidados de un negocio sobre una mesa: tarjeta de contacto con teléfono y correo de muestra sin enlazar, cartel de horario, plano ilustrado con ubicación y nota sobre qué ofrece.',
  },
  {
    id: 'escena-orden',
    estado: 'orden',
    titulo: 'No todas las empresas necesitan la misma web.',
    texto:
      'Decidimos qué debe verse primero, qué necesita más espacio y cómo llegar al contacto. La estructura sale de tu negocio, no de una plantilla.',
    descripcion:
      'Boceto flexible sobre retícula que muestra decisiones de jerarquía: qué bloque se ve primero, cuánto espacio ocupa cada parte y el recorrido hacia el contacto, con guías abiertas y sin bloques numerados.',
  },
  {
    id: 'escena-personalidad',
    estado: 'personalidad',
    titulo: 'Que te reconozcan antes incluso de conocerte.',
    texto:
      'La tipografía, el color y las imágenes trasladan el carácter de tu negocio a la pantalla. La web empieza a parecer tuya.',
    descripcion:
      'Dirección visual propia en pantalla con composición editorial asimétrica, titular de mayor escala tipográfica, paleta cálida coherente con el negocio e ilustración de fachada luminosa.',
  },
  {
    id: 'escena-claridad',
    estado: 'claridad',
    titulo: 'Menos dudas. Más motivos para elegirte.',
    texto:
      'Ver qué ofreces, consultar el horario, saber cómo llegar o ponerse en contacto. Sin ir saltando de una página a otra.',
    descripcion:
      'Vista web donde los materiales de la primera escena pasan a ser acciones claras en un mismo lugar: resumen de qué ofrece, horario legible de un vistazo, el plano ilustrado convertido en Cómo llegar y bloque destacado de contacto directo.',
  },
  {
    id: 'escena-terminada',
    estado: 'terminada',
    titulo: 'Tu negocio, preparado para llegar más lejos.',
    texto:
      'Tu propio espacio publicado y bajo tu control: una web clara en ordenador y móvil, estructurada para que los buscadores entiendan qué ofreces y tus clientes te encuentren y contacten sin rodeos.',
    descripcion:
      'Web completa en escritorio junto a una vista móvil propia: en ordenador se ven la apertura editorial con titular grande e ilustración luminosa a gran tamaño y el arranque legible de las secciones de servicios, horario, plano Cómo llegar y contacto con los mismos datos de muestra de la primera escena; en móvil, acciones grandes y directas para llamar, abrir Cómo llegar, consultar el horario y escribir.',
  },
];
