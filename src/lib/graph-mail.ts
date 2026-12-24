// Solo para código de servidor (rutas /api): usa el secreto de Microsoft 365.
// Envío de avisos por Microsoft Graph (Microsoft 365), igual que tecport.pe, tecportla.com y tecportglobal.com.
// App de Entra "tecport-web-formularios": solo puede enviar como MAIL_SENDER
// (RBAC para aplicaciones en Exchange, limitado al buzón compartido "Tecport Web").
// Variables: MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MAIL_SENDER,
//   MAIL_NOTIFY_TO      → avisos del formulario de contacto (puede ser una lista separada por comas).
//   MAIL_COMPLAINTS_TO  → avisos de denuncias. Si está vacío NO se envía correo: la denuncia queda solo en /admin.

const DEFAULT_SENDER = "noreply@tecportglobal.com";
const DEFAULT_NOTIFY_TO = "sales@tecportglobal.com";

export function graphConfigured() {
  return Boolean(process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET);
}

function splitList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

export function graphNotifyTo() {
  return splitList(process.env.MAIL_NOTIFY_TO || DEFAULT_NOTIFY_TO);
}

export function graphComplaintsTo() {
  return splitList(process.env.MAIL_COMPLAINTS_TO || "");
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Envía un correo. Devuelve true si Microsoft lo aceptó (HTTP 202). Nunca lanza error. */
export async function graphSend(options: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const log = (message: string) => console.error(`[graph-mail] ${message}`);

  if (!graphConfigured()) {
    log("faltan MS_TENANT_ID / MS_CLIENT_ID / MS_CLIENT_SECRET");
    return false;
  }

  const recipients = [...new Set((Array.isArray(options.to) ? options.to : [options.to]).map((r) => r.trim()))].filter(isEmail);
  if (recipients.length === 0) {
    log("sin destinatarios válidos");
    return false;
  }

  const sender = process.env.MAIL_SENDER || DEFAULT_SENDER;

  try {
    const tokenResponse = await fetch(
      `https://login.microsoftonline.com/${encodeURIComponent(process.env.MS_TENANT_ID!)}/oauth2/v2.0/token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: process.env.MS_CLIENT_ID!,
          client_secret: process.env.MS_CLIENT_SECRET!,
          scope: "https://graph.microsoft.com/.default",
          grant_type: "client_credentials",
        }),
        signal: AbortSignal.timeout(15000),
      },
    );
    const tokenJson = (await tokenResponse.json().catch(() => ({}))) as { access_token?: string };
    if (!tokenResponse.ok || !tokenJson.access_token) {
      log(`token HTTP ${tokenResponse.status}`);
      return false;
    }

    const message: Record<string, unknown> = {
      subject: options.subject,
      body: { contentType: "HTML", content: options.html },
      toRecipients: recipients.map((address) => ({ emailAddress: { address } })),
    };
    if (options.replyTo && isEmail(options.replyTo)) {
      message.replyTo = [{ emailAddress: { address: options.replyTo } }];
    }

    const sendResponse = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${tokenJson.access_token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ message, saveToSentItems: false }),
        signal: AbortSignal.timeout(15000),
      },
    );
    if (sendResponse.status !== 202) {
      log(`sendMail HTTP ${sendResponse.status} ${(await sendResponse.text()).slice(0, 300)}`);
      return false;
    }
    return true;
  } catch (error) {
    log(error instanceof Error ? error.message : "error desconocido");
    return false;
  }
}

/** HTML simple con los colores de la marca para los avisos de formularios. */
export function notificationHtml(options: { title: string; intro: string; rows: Array<[string, string]>; footer?: string }) {
  const tableRows = options.rows
    .map(
      ([label, value]) =>
        `<tr style="border-bottom:1px solid #eee;"><td style="background:#f9f9f9;"><strong>${escapeHtml(label)}</strong></td>` +
        `<td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");

  return (
    `<html><body style="font-family:Arial,sans-serif;color:#003558;">` +
    `<h2 style="color:#ce5d2a;">${escapeHtml(options.title)}</h2>` +
    `<p>${escapeHtml(options.intro)}</p>` +
    `<table border="0" cellpadding="8" style="border-collapse:collapse;min-width:300px;border:1px solid #ddd;">${tableRows}</table>` +
    (options.footer ? `<p style="color:#676867;font-size:12px;">${escapeHtml(options.footer)}</p>` : "") +
    `</body></html>`
  );
}
