# M&G Websites · web corporativa

Proyecto definitivo de la web de M&G Websites (Gonzalo y Mauro).
**Estado: Fase 1. Esqueleto navegable con la historia de Inicio en viñetas estáticas.**
No está publicada ni conectada a ningún repositorio remoto.

## Cómo abrirla en local

Requisitos: Node.js 22 o superior (probado con Node 24).

```powershell
cd C:\Users\gonza\Proyectos\mg-websites
npm install          # solo la primera vez
npm run dev          # abre http://localhost:4321
```

Otros comandos:

| Comando | Para qué sirve |
|---|---|
| `npm run build` | Genera la web estática en `dist/` (HTML, CSS y JS) |
| `npm run preview` | Sirve `dist/` en local para revisarla tal y como se publicaría |
| `npm run check` | Comprueba tipos y errores de los componentes |
| `npm run check:pendientes` | Lista todos los datos pendientes y dónde aparecen |

Para verla desde el móvil en la misma red wifi: `npm run dev -- --host` y abrir en el móvil la
dirección `http://IP-DEL-ORDENADOR:4321` que muestra la consola.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Correo, teléfono, WhatsApp, modo borrador | `src/data/site.ts` |
| Lista de pendientes | `src/data/pendientes.ts` |
| Textos de la historia de Inicio | `src/data/historia.ts` |
| Servicios, proceso, FAQ, presupuesto | `src/data/contenido.ts` |
| Colores y tipografía (provisionales) | `src/styles/tokens.css` |
| Navegador conceptual de la historia | `src/components/story/BrowserMock.astro` |

## Reglas del proyecto

- No inventar clientes, reseñas, precios ni datos de contacto: usar `<Pendiente id="…" />`.
- No poner botones activos que no funcionen (el correo solo aparece como enlace cuando se rellena en `site.ts`).
- No incluir datos de terceros (`*.csv` está excluido en `.gitignore`).
- El ejemplo de la historia es conceptual y válido para cualquier sector.
- Los originales de marca están en `brand-source/` (excluido de Git); la web usa las versiones optimizadas de `src/assets/brand/` y `public/`.
