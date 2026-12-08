// Lista los datos PENDIENTES del proyecto y dónde se usan.
// Uso: npm run check:pendientes
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const registro = readFileSync(join(root, 'src/data/pendientes.ts'), 'utf8');

// Lee el registro sin ejecutar TypeScript: `clave: { area: '...', texto: '...' }`
const entradas = [...registro.matchAll(/(\w+):\s*\{\s*area:\s*'([^']+)',\s*texto:\s*\n?\s*'([^']+)'/g)].map(
  ([, id, area, texto]) => ({ id, area, texto, usos: [] }),
);
const porId = Object.fromEntries(entradas.map((e) => [e.id, e]));

function* archivos(dir) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) yield* archivos(ruta);
    else if (/\.(astro|ts|mjs)$/.test(nombre)) yield ruta;
  }
}

for (const ruta of archivos(join(root, 'src'))) {
  if (ruta.endsWith('pendientes.ts') || ruta.endsWith('Pendiente.astro')) continue;
  const txt = readFileSync(ruta, 'utf8');
  const usos = [
    ...txt.matchAll(/<Pendiente[^>]*\bid="(\w+)"/g),
    ...txt.matchAll(/pendiente:\s*'(\w+)'/g),
  ];
  for (const [, id] of usos) {
    if (!porId[id]) console.warn(`⚠ id desconocido "${id}" en ${relative(root, ruta)}`);
    else porId[id].usos.push(relative(root, ruta).replaceAll('\\', '/'));
  }
}

const site = readFileSync(join(root, 'src/data/site.ts'), 'utf8');
const contactoSinDato = [...site.matchAll(/(\w+):\s*null as string \| null/g)].map((m) => m[1]);

console.log(`\nPENDIENTES DE M&G WEBSITES (${entradas.length})\n`);
let area = '';
for (const e of entradas.sort((a, b) => a.area.localeCompare(b.area))) {
  if (e.area !== area) console.log(`\n■ ${(area = e.area)}`);
  const donde = e.usos.length ? [...new Set(e.usos)].join(', ') : '(sin uso visible en la web)';
  console.log(`  · ${e.texto}\n      ${donde}`);
}
console.log(`\nDatos de contacto sin rellenar en src/data/site.ts: ${contactoSinDato.join(', ') || 'ninguno'}`);
console.log('Recuerda: no publicar la web mientras haya pendientes legales o de contacto.\n');
