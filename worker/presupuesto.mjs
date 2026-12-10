/**
 * Endpoint servidor para procesar y enviar solicitudes de presupuesto (`/api/presupuesto`).
 *
 * Compatible con Cloudflare Workers (producción) y con el servidor local de Astro (`npm run dev`).
 * Utiliza únicamente APIs estándar de la plataforma Web (`Request`, `Response`, `fetch`).
 *
 * Variables de entorno admitidas:
 * - `RESEND_API_KEY` (obligatoria para activar el envío real): clave privada de Resend.
 * - `CONTACT_TO_EMAIL` (opcional): correo de destino; por defecto usa `mgwebsites.contact@gmail.com`.
 * - `CONTACT_FROM_EMAIL` (opcional): remitente verificado en Resend; por defecto `M&G Websites <onboarding@resend.dev>`.
 */

const DEFAULT_TO_EMAIL = 'mgwebsites.contact@gmail.com';
const DEFAULT_FROM_EMAIL = 'M&G Websites <onboarding@resend.dev>';
const RESEND_API_URL = 'https://api.resend.com/emails';
const MAX_BODY_BYTES = 24_576;

/** @type {Record<string, string>} */
export const TIPOS_PROYECTO = {
  'web-nueva': 'Web nueva',
  rediseno: 'Rediseño',
  'una-pagina': 'Web de una sola página',
  otro: 'Otro',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * @param {number} status
 * @param {Record<string, unknown>} payload
 * @param {Record<string, string>} [extraHeaders]
 */
function jsonResponse(status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

/** @param {unknown} value */
function cleanLine(value) {
  return typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim() : '';
}

/** @param {unknown} value */
function cleanMultiline(value) {
  return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : '';
}

/** @param {string} str */
function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Valida los campos del formulario de presupuesto.
 * @param {Record<string, unknown>} raw
 */
export function validarPresupuesto(raw) {
  const nombre = cleanLine(raw.nombre);
  const negocio = cleanLine(raw.negocio);
  const email = cleanLine(raw.email).toLowerCase();
  const tipo = cleanLine(raw.tipo);
  const descripcion = cleanMultiline(raw.descripcion);

  /** @type {Record<string, string>} */
  const errors = {};

  if (!nombre) {
    errors.nombre = 'Indica tu nombre.';
  } else if (nombre.length < 2) {
    errors.nombre = 'El nombre debe tener al menos 2 caracteres.';
  } else if (nombre.length > 120) {
    errors.nombre = 'El nombre no puede superar los 120 caracteres.';
  }

  if (!negocio) {
    errors.negocio = 'Indica el nombre de tu negocio o actividad.';
  } else if (negocio.length < 2) {
    errors.negocio = 'El nombre del negocio debe tener al menos 2 caracteres.';
  } else if (negocio.length > 160) {
    errors.negocio = 'El nombre del negocio no puede superar los 160 caracteres.';
  }

  if (!email) {
    errors.email = 'Indica un correo electrónico de contacto.';
  } else if (email.length > 254 || !EMAIL_RE.test(email)) {
    errors.email = 'Introduce una dirección de correo electrónico válida (por ejemplo, nombre@dominio.es).';
  }

  if (!tipo || !(tipo in TIPOS_PROYECTO)) {
    errors.tipo = 'Selecciona el tipo de proyecto.';
  }

  if (!descripcion) {
    errors.descripcion = 'Cuéntanos brevemente en qué consiste el proyecto.';
  } else if (descripcion.length < 15) {
    errors.descripcion = 'Añade algún detalle más sobre lo que necesitas (al menos 15 caracteres).';
  } else if (descripcion.length > 4000) {
    errors.descripcion = 'La descripción no puede superar los 4.000 caracteres.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      nombre,
      negocio,
      email,
      tipo,
      tipoLabel: TIPOS_PROYECTO[tipo] || tipo,
      descripcion,
    },
  };
}

/**
 * @param {Request} request
 * @param {Record<string, string | undefined>} env
 */
export async function handlePresupuestoRequest(request, env = {}) {
  if (request.method !== 'POST') {
    return jsonResponse(
      405,
      { ok: false, error: 'Método no permitido.' },
      { Allow: 'POST' },
    );
  }

  const origin = request.headers.get('origin');
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const reqHost = new URL(request.url).host;
      if (originHost !== reqHost) {
        return jsonResponse(403, { ok: false, error: 'Origen de la solicitud no autorizado.' });
      }
    } catch {
      return jsonResponse(403, { ok: false, error: 'Origen de la solicitud no válido.' });
    }
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(415, {
      ok: false,
      error: 'Formato de solicitud no compatible.',
    });
  }

  let bodyText = '';
  try {
    bodyText = await request.text();
  } catch {
    return jsonResponse(400, { ok: false, error: 'No se ha podido leer la solicitud.' });
  }

  if (!bodyText || bodyText.length > MAX_BODY_BYTES) {
    return jsonResponse(413, {
      ok: false,
      error: 'La solicitud supera el tamaño máximo permitido.',
    });
  }

  /** @type {Record<string, unknown>} */
  let payload;
  try {
    const parsed = JSON.parse(bodyText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse(400, { ok: false, error: 'Datos de formulario no válidos.' });
    }
    payload = /** @type {Record<string, unknown>} */ (parsed);
  } catch {
    return jsonResponse(400, { ok: false, error: 'Formato JSON no válido.' });
  }

  // Campo señuelo contra bots automatizados
  if (cleanLine(payload.sitio_actual_hp)) {
    return jsonResponse(400, {
      ok: false,
      error: 'No se ha podido procesar la solicitud.',
    });
  }

  const { valid, errors, data } = validarPresupuesto(payload);
  if (!valid) {
    return jsonResponse(400, {
      ok: false,
      error: 'Revisa los campos marcados antes de enviar.',
      errors,
    });
  }

  const apiKey = (env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return jsonResponse(503, {
      ok: false,
      code: 'MAIL_NOT_CONFIGURED',
      error:
        'El servicio de envío del formulario está pendiente de activación en este entorno. Puedes escribirnos directamente por correo electrónico.',
    });
  }

  const toEmail = (env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL).trim();
  const fromEmail = (env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim();

  const fecha = new Date().toISOString();
  const subject = `Solicitud de presupuesto · ${data.negocio} (${data.tipoLabel})`;

  const textBody = [
    'Nueva solicitud de presupuesto recibida desde la web de M&G Websites',
    '--------------------------------------------------------------------',
    `Nombre: ${data.nombre}`,
    `Negocio: ${data.negocio}`,
    `Correo electrónico: ${data.email}`,
    `Tipo de proyecto: ${data.tipoLabel}`,
    '',
    'Descripción del proyecto:',
    data.descripcion,
    '',
    '--------------------------------------------------------------------',
    `Fecha UTC: ${fecha}`,
  ].join('\n');

  const htmlDescripcion = escapeHtml(data.descripcion).replaceAll('\n', '<br />');
  const htmlBody = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#f6f1e7;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#131a2b;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d9cfbd;border-radius:12px;overflow:hidden;">
      <div style="padding:18px 24px;background:#131a2b;color:#f3ece0;">
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#f29c0d;font-weight:700;">M&amp;G Websites</div>
        <h1 style="margin:6px 0 0;font-size:20px;line-height:1.25;">Nueva solicitud de presupuesto</h1>
      </div>
      <div style="padding:24px;">
        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.5;">
          <tr>
            <td style="padding:8px 0;color:#4a5368;width:160px;vertical-align:top;"><strong>Nombre</strong></td>
            <td style="padding:8px 0;color:#131a2b;">${escapeHtml(data.nombre)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#4a5368;border-top:1px solid #ece4d4;vertical-align:top;"><strong>Negocio</strong></td>
            <td style="padding:8px 0;color:#131a2b;border-top:1px solid #ece4d4;">${escapeHtml(data.negocio)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#4a5368;border-top:1px solid #ece4d4;vertical-align:top;"><strong>Correo</strong></td>
            <td style="padding:8px 0;color:#131a2b;border-top:1px solid #ece4d4;"><a href="mailto:${escapeHtml(data.email)}" style="color:#2e86b0;">${escapeHtml(data.email)}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#4a5368;border-top:1px solid #ece4d4;vertical-align:top;"><strong>Tipo de proyecto</strong></td>
            <td style="padding:8px 0;color:#131a2b;border-top:1px solid #ece4d4;">${escapeHtml(data.tipoLabel)}</td>
          </tr>
        </table>
        <div style="margin-top:18px;padding-top:16px;border-top:1px solid #d9cfbd;">
          <div style="font-size:13px;text-transform:uppercase;letter-spacing:0.06em;color:#4a5368;font-weight:700;margin-bottom:8px;">Descripción del proyecto</div>
          <div style="padding:14px 16px;background:#f6f1e7;border-radius:8px;font-size:15px;line-height:1.6;color:#131a2b;">${htmlDescripcion}</div>
        </div>
      </div>
    </div>
  </body>
</html>`;

  try {
    const upstream = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => '');
      console.error('[presupuesto] Error del proveedor de correo:', upstream.status, errText);
      return jsonResponse(502, {
        ok: false,
        error:
          'No hemos podido enviar tu solicitud en este momento. Por favor, inténtalo de nuevo en unos minutos o escríbenos directamente por correo electrónico.',
      });
    }

    return jsonResponse(200, { ok: true });
  } catch (err) {
    console.error('[presupuesto] Fallo de red al enviar correo:', err);
    return jsonResponse(502, {
      ok: false,
      error:
        'Se ha producido un problema de conexión al enviar la solicitud. Inténtalo de nuevo o escríbenos directamente por correo electrónico.',
    });
  }
}
