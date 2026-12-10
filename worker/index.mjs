import { handlePresupuestoRequest } from './presupuesto.mjs';

/**
 * Punto de entrada de Cloudflare Workers.
 * - `POST /api/presupuesto`: valida y envía la solicitud de presupuesto al correo corporativo.
 * - Resto de rutas: delega en los archivos estáticos compilados en `./dist`.
 */
export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS?: { fetch: (req: Request) => Promise<Response> }, RESEND_API_KEY?: string, CONTACT_TO_EMAIL?: string, CONTACT_FROM_EMAIL?: string }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/presupuesto' || url.pathname === '/api/presupuesto/') {
      return handlePresupuestoRequest(request, env);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
