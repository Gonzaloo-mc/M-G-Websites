// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { handlePresupuestoRequest } from './worker/presupuesto.mjs';

/**
 * Une fragmentos binarios en un único `Uint8Array` usando solo tipos estándar.
 * @param {Uint8Array[]} parts
 */
function concatBytes(parts) {
  let total = 0;
  for (const p of parts) total += p.byteLength;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.byteLength;
  }
  return out;
}

/**
 * Middleware local para `astro dev`: ejecuta el mismo endpoint `/api/presupuesto`
 * que Cloudflare Workers leyendo variables de `.env` y del entorno del sistema.
 * @returns {import('astro').AstroIntegration}
 */
function presupuestoLocalApi() {
  return {
    name: 'mg-presupuesto-local-api',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((rawReq, rawRes, next) => {
          const req = /** @type {{
            url?: string;
            method?: string;
            headers?: Record<string, string | string[] | undefined>;
            on: (event: string, cb: (arg?: unknown) => void) => void;
          }} */ (/** @type {unknown} */ (rawReq));

          const res = /** @type {{
            statusCode: number;
            setHeader: (name: string, value: string) => void;
            end: (chunk?: Uint8Array) => void;
          }} */ (/** @type {unknown} */ (rawRes));

          const rawUrl = req.url || '';
          const pathname = rawUrl.split('?')[0];
          if (pathname !== '/api/presupuesto' && pathname !== '/api/presupuesto/') {
            next();
            return;
          }

          /** @type {Uint8Array[]} */
          const chunks = [];
          const encoder = new TextEncoder();

          req.on('data', (chunk) => {
            if (typeof chunk === 'string') chunks.push(encoder.encode(chunk));
            else if (chunk instanceof Uint8Array) chunks.push(chunk);
          });

          req.on('end', async () => {
            try {
              const proc = /** @type {{ cwd?: () => string; env?: Record<string, string | undefined> } | undefined} */ (
                Reflect.get(globalThis, 'process')
              );
              const procEnv = proc?.env || {};
              const cwd = proc?.cwd ? proc.cwd() : '.';
              const fileEnv = loadEnv(procEnv.NODE_ENV || 'development', cwd, '');
              const env = { ...fileEnv, ...procEnv };

              const reqHeaders = req.headers || {};
              const host =
                (typeof reqHeaders.host === 'string' ? reqHeaders.host : '') || 'localhost:4321';
              const headers = new Headers();
              for (const [k, v] of Object.entries(reqHeaders)) {
                if (Array.isArray(v)) headers.set(k, v.join(', '));
                else if (typeof v === 'string') headers.set(k, v);
              }

              const method = req.method || 'GET';
              const bodyBytes = concatBytes(chunks);
              const webReq = new Request(`http://${host}${rawUrl}`, {
                method,
                headers,
                body: method === 'GET' || method === 'HEAD' ? undefined : bodyBytes,
              });

              const webRes = await handlePresupuestoRequest(webReq, env);
              res.statusCode = webRes.status;
              webRes.headers.forEach((val, key) => res.setHeader(key, val));
              const arrayBuf = await webRes.arrayBuffer();
              res.end(new Uint8Array(arrayBuf));
            } catch {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(encoder.encode(JSON.stringify({ ok: false, error: 'Error interno.' })));
            }
          });
        });
      },
    },
  };
}

// Sitio estático en `dist/` + endpoint `/api/presupuesto` en Cloudflare Workers (y en local).
// `site` queda pendiente hasta tener dominio definitivo.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [presupuestoLocalApi()],
});
