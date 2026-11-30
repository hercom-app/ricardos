import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

export type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  fromName: string;
  teamInbox: string[];
};

export function getMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const teamRaw = process.env.CONTACT_TO?.trim() || user;

  const port = Number(process.env.SMTP_PORT ?? "465");
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true" || process.env.SMTP_SECURE === "1"
      : port === 465;

  const from = process.env.CONTACT_FROM?.trim() || user;
  const fromName = process.env.CONTACT_FROM_NAME?.trim() || "Ricardos y Más";
  const teamInbox = teamRaw
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  return { host, port, secure, user, pass, from, fromName, teamInbox };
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

export async function sendTeamLeadEmail(
  config: MailConfig,
  payload: {
    nombres: string;
    apellidos: string;
    correo: string;
    telefono: string;
    empresa: string;
    pais: string;
    asunto: string;
    mensaje: string;
    serviciosTexto: string;
  },
) {
  const nombreCompleto = `${payload.nombres} ${payload.apellidos}`.trim();
  const subject =
    payload.asunto.trim().length > 0
      ? `Contacto web — ${payload.asunto.trim()}`
      : `Contacto web — ${nombreCompleto}`;

  const text = [
    "Nueva solicitud desde ricardosymas.com",
    "",
    `Nombres: ${payload.nombres}`,
    `Apellidos: ${payload.apellidos}`,
    `Correo: ${payload.correo}`,
    payload.telefono ? `Teléfono: ${payload.telefono}` : null,
    payload.empresa ? `Empresa: ${payload.empresa}` : null,
    payload.pais ? `País: ${payload.pais}` : null,
    payload.asunto ? `Asunto: ${payload.asunto}` : null,
    "",
    "Servicios de interés:",
    payload.serviciosTexto,
    "",
    payload.mensaje ? `Mensaje:\n${payload.mensaje}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const transport = createTransport(config);
  await transport.sendMail({
    from: `"${config.fromName}" <${config.from}>`,
    to: config.teamInbox.join(", "),
    replyTo: payload.correo,
    subject,
    text,
  });
}

export async function sendVisitorConfirmation(
  config: MailConfig,
  payload: { nombres: string; correo: string },
) {
  const transport = createTransport(config);
  const subject = "Recibimos tu solicitud — Ricardos y Más";
  const text = [
    `Hola ${payload.nombres},`,
    "",
    "Gracias por contactarnos. Recibimos tu mensaje y uno de nuestros especialistas revisará tu solicitud.",
    "Te responderemos a este correo lo antes posible.",
    "",
    "— Ricardos y Más",
    "https://www.ricardosymas.com",
  ].join("\n");

  const html = `
    <p>Hola ${escapeHtml(payload.nombres)},</p>
    <p>Gracias por contactarnos. Recibimos tu mensaje y uno de nuestros especialistas revisará tu solicitud.</p>
    <p>Te responderemos a este correo lo antes posible.</p>
    <p>— <strong>Ricardos y Más</strong><br>
    <a href="https://www.ricardosymas.com">www.ricardosymas.com</a></p>
  `.trim();

  await transport.sendMail({
    from: `"${config.fromName}" <${config.from}>`,
    to: payload.correo,
    subject,
    text,
    html,
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}