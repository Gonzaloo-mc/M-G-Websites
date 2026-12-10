# Estado de M&G Websites

Fecha: 10 dic 2026  
Estado: diseño y contenidos aprobados en local. No publicar todavía.

## Hecho
- Inicio con titular «Tu negocio merece una web a la altura de tu trabajo» en la paleta de marca, logo central, «Explorar» y «Quiero mi web» como acción principal. Cabecera compacta en páginas interiores.
- Scrollytelling completo y aprobado (escenas 1 → 5), con cinco viñetas estáticas si el navegador no admite la animación o está activado Reducir movimiento.
- «Qué hacemos» en Inicio: un único desplegable con los tres tipos de web, los nueve elementos opcionales y la nota del INE sobre empresas (82,9 % y 36,2 %). No hay página pública de Servicios.
- «Sobre nosotros» permanece en Inicio, sin página independiente ni fotos del equipo. Proyectos sigue oculto.
- Proceso completo en «Cómo trabajamos» y propiedad de la web en «Cómo preparamos tu presupuesto», sin duplicarlos en Inicio. FAQ de mantenimiento: no ofrecemos mantenimiento continuo; podemos valorar ayuda puntual.
- «Volver arriba» flotante en todas las páginas. Ajustados el espaciado de Contacto y Servicios y la tipografía de «Qué hacemos» y «Sobre nosotros», sin cambiar el azul ni la escala global.
- Selector de correo en Contacto y pie: Gmail, Outlook web, aplicación de correo y copiar dirección. Destinatario: `mgwebsites.contact@gmail.com`. Asunto: «Solicitud de presupuesto para una web».
- Última verificación registrada: `npm run check` sin errores ni avisos, `npm run build` con 6 páginas y revisión visual a 1440 y 390 px.

## No tocar sin avisar
- Titular y apertura de Inicio, logo, «Explorar» y sus anclajes, colores y cinco escenas aprobadas (`StoryMorph.astro`).
- Navegación: «Qué hacemos» → `/#que-hacemos` (abre el desplegable), «Sobre nosotros» → `/#sobre-nosotros`, «Cómo trabajamos» → `/como-trabajamos/`, «Quiero mi web» → `/contacto/`.
- Guadalajara solo en «Sobre nosotros». No reactivar Servicios ni Proyectos como páginas públicas.
- No añadir proveedores ni publicar sin autorización.

## Pendiente antes de publicar

### Contacto y decisiones internas
- Incorporar los dos teléfonos y sus enlaces de llamada y WhatsApp cuando ambos aprueben hacer públicos sus números.
- Completar el formulario de presupuesto con imágenes opcionales: decidir campos, límites de adjuntos, proveedor y dónde se reciben y guardan las solicitudes. El envío aún no está conectado.
- Probar el selector de correo con sesión iniciada en Gmail y Outlook web y con la aplicación de correo del sistema, sin enviar nada. Se han verificado las URL y la copia, no los borradores autenticados.
- Cerrar plazos, revisiones y traspaso. Revisar los marcadores `Pendiente`; no ocultarlos sin resolver lo que señalan.
- Decidir si se añade una versión inglesa propia. La versión actual está en español.

### Asesoría
- Confirmar titular, datos fiscales y domicilio aplicables, facturación y pagos.
- Finalizar Aviso legal y Política de privacidad con datos reales y con el funcionamiento definitivo de Contacto. Los textos actuales son borradores.

### Publicación
- Elegir dominio y alojamiento. Configurar HTTPS, URL canónicas e imagen al compartir.
- Revisar cookies y terceros en el entorno final. Validar enlaces y contacto en un móvil real y ejecutar `npm run check`, `npm run build` y `npm run check:pendientes`.
- Mantener el modo borrador (`noindex, nofollow`) hasta autorizar la publicación.

## Siguiente proyecto
- Crear `mg-astro-starter` en una carpeta separada: base técnica reutilizable para webs informativas de clientes, con datos y marca centralizados, componentes neutros y guías breves de adaptación, revisión y entrega.
- No copiar el diseño ni el scrollytelling de M&G. No modificar esta web como parte de ese encargo.