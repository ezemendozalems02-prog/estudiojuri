import "server-only";
import nodemailer from "nodemailer";
import { contactAreas, type ContactData } from "./contact-schema";

/**
 * Entrega de consultas. Se activa por variables de entorno (ver .env.example):
 *   - SMTP_*               → correo desde la casilla del estudio
 *   - CONTACT_WEBHOOK_URL  → backend o CRM propio
 * Nunca registrar el contenido de las consultas en logs.
 */
export async function deliverContact(data: ContactData): Promise<"sent" | "not-configured"> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_WEBHOOK_URL } = process.env;
  const area = contactAreas.find((a) => a.value === data.area)!.label;

  if (SMTP_HOST && SMTP_USER && SMTP_PASS && CONTACT_TO) {
    const port = Number(SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      connectionTimeout: 10_000,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: { name: "Sitio web Legal Libra", address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: { name: data.nombre, address: data.email },
      subject: `Nueva consulta web: ${area}`,
      text: [
        `Nombre: ${data.nombre}`,
        `Teléfono: ${data.telefono}`,
        `Correo: ${data.email}`,
        `Área: ${area}`,
        "",
        data.mensaje,
      ].join("\n"),
    });
    return "sent";
  }

  if (CONTACT_WEBHOOK_URL) {
    const response = await fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook respondió ${response.status}`);
    return "sent";
  }

  return "not-configured";
}
