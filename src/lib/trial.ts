/**
 * Prueba gratuita anterior al editor (`/editor-bc3`): ya no se ofrece. Queda la
 * confirmación, para los enlaces enviados. El visitante subía un BC3 y recibía por
 * email el BC3 con descompuestos y el Excel de costes directos por oficio.
 * Habla con la API pública de Constrik (`/public/prueba`), sin cookies.
 */

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "https://api.constrik.com";

export const EDITOR_PATH = "/editor-bc3";

export async function trialFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_URL}/public/prueba${path}`, {
    ...init,
    // Sin credenciales: la cookie de sesión de app.constrik.com no tiene nada
    // que hacer aquí (y dispararía la comprobación CSRF de la API).
    credentials: "omit",
  });
  let body: { detail?: string; [k: string]: unknown } = {};
  try {
    body = await res.json();
  } catch {
    /* respuesta sin JSON */
  }
  return { ok: res.ok, status: res.status, body };
}
