import { contactSchema, toFieldErrors } from "@/lib/contact-schema";
import { deliverContact } from "@/lib/contact-delivery";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
/** Límite básico por instancia; para tráfico abusivo, sumar reglas en el hosting. */
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Formato no admitido." }, { status: 415 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  // Campo trampa: las personas no lo ven, los bots suelen completarlo.
  if (body && typeof body === "object" && "website" in body && body.website) {
    return Response.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ errors: toFieldErrors(parsed.error) }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Recibimos varios envíos seguidos. Probá nuevamente en unos minutos." },
      { status: 429 },
    );
  }

  try {
    if ((await deliverContact(parsed.data)) === "sent") return Response.json({ ok: true });
  } catch (error) {
    console.error("[contacto] Falló la entrega:", error instanceof Error ? error.name : "desconocido");
    return Response.json(
      { error: "No pudimos enviar tu consulta. Intentá nuevamente en unos minutos." },
      { status: 502 },
    );
  }

  // Sin destino configurado nunca se simula un envío exitoso en producción.
  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, simulated: true });
  return Response.json(
    { error: "El formulario no está disponible en este momento." },
    { status: 503 },
  );
}
