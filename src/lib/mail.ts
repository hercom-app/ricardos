import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

const SITE = "https://www.ricardosymas.com";

export type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  fromName: string;
  teamInbox: string[];
  siteUrl: string;
};

export type ContactPayload = {
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  empresa: string;
  asunto: string;
  mensaje: string;
  servicios: string[];
};

export function getMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim().replace(/^['"]|['"]$/g, "");
  if (!host || !user || !pass) return null;

  const teamRaw = process.env.CONTACT_TO?.trim() || user;
  const port = Number(process.env.SMTP_PORT ?? "465");
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true" || process.env.SMTP_SECURE === "1"
      : port === 465;

  return {
    host,
    port,
    secure,
    user,
    pass,
    from: process.env.CONTACT_FROM?.trim() || user,
    fromName: process.env.CONTACT_FROM_NAME?.trim() || "Ricardos y Más",
    teamInbox: teamRaw
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean),
    siteUrl: (process.env.CONTACT_SITE_URL?.trim() || SITE).replace(/\/$/, ""),
  };
}

function createTransport(config: MailConfig) {
  const options: SMTPTransport.Options = {
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
  };
  return nodemailer.createTransport(options);
}

function wrapEmail(body: string) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Ricardos y Más</title>
</head>
<body style="margin:0;padding:0;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
    <tr>
      <td align="center" style="padding:32px 16px 48px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:560px;max-width:100%;">
          ${body}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function logoRow(siteUrl: string) {
  const mark = `${siteUrl}/logo-mark.png`;
  return `<tr>
    <td style="padding:0 0 28px;">
      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr>
          <td valign="middle" style="padding:0 10px 0 0;">
            <img src="${mark}" width="42" height="44" alt="Ricardos y Más" style="display:block;border:0;width:42px;height:auto;" />
          </td>
          <td valign="middle">
            <p style="margin:0;font-size:15px;line-height:1;font-weight:700;letter-spacing:-0.03em;color:#2C4A6E;font-family:Arial,Helvetica,sans-serif;">RICARDOS</p>
            <p style="margin:4px 0 0;font-size:11px;line-height:1;font-weight:500;letter-spacing:0.18em;color:#6B8499;font-family:Arial,Helvetica,sans-serif;">&amp; MÁS</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>`;
}

function footer(siteUrl: string) {
  const link = `color:#6b7280;text-decoration:none;`;
  return `<tr>
    <td style="padding:36px 0 0;">
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 28px;" />
      <p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:#9ca3af;text-align:center;">
        <a href="${siteUrl}" style="${link}">Inicio</a>
        &nbsp;·&nbsp;
        <a href="${siteUrl}/#experiencia" style="${link}">Experiencia</a>
        &nbsp;·&nbsp;
        <a href="${siteUrl}/#contacto" style="${link}">Contacto</a>
      </p>
      <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#9ca3af;text-align:center;">
        RICARDOS Y MÁS SAC · Consultoría y tecnología · Lima, Perú
      </p>
      <p style="margin:0;font-size:13px;line-height:1.6;text-align:center;">
        <a href="${siteUrl}" style="color:#2563eb;text-decoration:underline;">www.ricardosymas.com</a>
      </p>
    </td>
  </tr>`;
}

function fieldRow(label: string, value: string) {
  if (!value.trim()) return "";
  return `<tr>
    <td style="padding:0 0 22px;">
      <p style="margin:0 0 4px;font-size:13px;line-height:1.4;color:#9ca3af;">${escapeHtml(label)}</p>
      <p style="margin:0;font-size:16px;line-height:1.5;color:#111827;">${escapeHtml(value).replaceAll("\n", "<br />")}</p>
    </td>
  </tr>`;
}

function servicesRow(items: string[]) {
  if (items.length === 0) return "";
  const rows = items
    .map(
      (item) => `<tr>
        <td valign="top" style="padding:0 10px 8px 0;width:22px;">
          <span style="display:inline-block;width:16px;height:16px;border:1.5px solid #14191f;border-radius:3px;background:#14191f;color:#ffffff;font-size:11px;line-height:16px;text-align:center;font-weight:700;">✓</span>
        </td>
        <td valign="top" style="padding:0 0 8px;font-size:16px;line-height:1.45;color:#111827;">${escapeHtml(item)}</td>
      </tr>`,
    )
    .join("");

  return `<tr>
    <td style="padding:0 0 22px;">
      <p style="margin:0 0 10px;font-size:13px;line-height:1.4;color:#9ca3af;">Preferencia de servicios</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${rows}
      </table>
    </td>
  </tr>`;
}

function payloadDetailsHtml(payload: ContactPayload) {
  return `
    ${fieldRow("Nombres", payload.nombres)}
    ${fieldRow("Apellidos", payload.apellidos)}
    ${fieldRow("Correo electrónico", payload.correo)}
    ${fieldRow("Teléfono", payload.telefono)}
    ${fieldRow("Empresa", payload.empresa)}
    ${fieldRow("Asunto", payload.asunto)}
    ${servicesRow(payload.servicios)}
    ${fieldRow("Mensaje", payload.mensaje)}
  `;
}

function payloadDetailsText(payload: ContactPayload) {
  return [
    payload.nombres ? `Nombres: ${payload.nombres}` : null,
    payload.apellidos ? `Apellidos: ${payload.apellidos}` : null,
    `Correo electrónico: ${payload.correo}`,
    payload.telefono ? `Teléfono: ${payload.telefono}` : null,
    payload.empresa ? `Empresa: ${payload.empresa}` : null,
    payload.asunto ? `Asunto: ${payload.asunto}` : null,
    "",
    "Preferencia de servicios:",
    payload.servicios.map((s) => `☑ ${s}`).join("\n"),
    "",
    payload.mensaje ? `Mensaje:\n${payload.mensaje}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

function ctaButton(href: string, label: string) {
  return `<tr>
    <td style="padding:8px 0 8px;">
      <a href="${href}" style="display:inline-block;background:#14191f;color:#ffffff;text-decoration:none;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:700;letter-spacing:0.01em;">
        ${escapeHtml(label)}
      </a>
    </td>
  </tr>`;
}

function fullName(payload: ContactPayload) {
  return `${payload.nombres} ${payload.apellidos}`.trim();
}

function teamHtml(config: MailConfig, payload: ContactPayload) {
  const body = `
    ${logoRow(config.siteUrl)}
    <tr>
      <td style="padding:0 0 6px;">
        <p style="margin:0;font-size:13px;color:#9ca3af;">Nueva solicitud web</p>
      </td>
    </tr>
    <tr>
      <td style="padding:0 0 28px;">
        <h1 style="margin:0;font-size:28px;line-height:1.2;font-weight:700;color:#111827;">Contacto desde ricardosymas.com</h1>
      </td>
    </tr>
    ${payloadDetailsHtml(payload)}
    ${ctaButton(config.siteUrl, "Visitar ricardosymas.com")}
    ${footer(config.siteUrl)}
  `;
  return wrapEmail(body);
}

function visitorHtml(config: MailConfig, payload: ContactPayload) {
  const nombre = escapeHtml(payload.nombres);

  const body = `
    ${logoRow(config.siteUrl)}
    <tr>
      <td style="padding:8px 0 8px;">
        <p style="margin:0;font-size:14px;color:#9ca3af;">Solicitud recibida</p>
      </td>
    </tr>
    <tr>
      <td style="padding:0 0 20px;">
        <h1 style="margin:0;font-size:32px;line-height:1.15;font-weight:700;color:#111827;">Recibimos tu requerimiento</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:0 0 28px;">
        <p style="margin:0;font-size:16px;line-height:1.65;color:#374151;">
          Hola ${nombre}. Guardamos tu solicitud. Un especialista de Ricardos y Más la revisará
          y te escribirá lo más pronto posible. Este es el resumen de lo que nos enviaste:
        </p>
      </td>
    </tr>
    ${payloadDetailsHtml(payload)}
    ${ctaButton(config.siteUrl, "Visitar ricardosymas.com")}
    ${footer(config.siteUrl)}
  `;
  return wrapEmail(body);
}

function teamText(payload: ContactPayload) {
  return ["Nueva solicitud desde ricardosymas.com", "", payloadDetailsText(payload)].join("\n");
}

export async function sendTeamLeadEmail(config: MailConfig, payload: ContactPayload) {
  const nombreCompleto = fullName(payload);
  const subject =
    payload.asunto.trim().length > 0
      ? `Contacto web — ${payload.asunto.trim()}`
      : `Contacto web — ${nombreCompleto}`;

  const transport = createTransport(config);
  await transport.sendMail({
    from: `"${config.fromName}" <${config.from}>`,
    to: config.teamInbox.join(", "),
    replyTo: payload.correo,
    subject,
    text: teamText(payload),
    html: teamHtml(config, payload),
  });
}

export async function sendVisitorConfirmation(config: MailConfig, payload: ContactPayload) {
  const transport = createTransport(config);
  const text = [
    `Hola ${payload.nombres},`,
    "",
    "Guardamos tu solicitud. Un especialista de Ricardos y Más la revisará y te escribirá lo más pronto posible.",
    "Este es el resumen de lo que nos enviaste:",
    "",
    payloadDetailsText(payload),
    "",
    "— Ricardos y Más",
    config.siteUrl,
  ].join("\n");

  await transport.sendMail({
    from: `"${config.fromName}" <${config.from}>`,
    to: payload.correo,
    subject: "Recibimos tu requerimiento — Ricardos y Más",
    text,
    html: visitorHtml(config, payload),
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
