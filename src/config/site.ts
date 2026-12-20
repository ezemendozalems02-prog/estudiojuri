/**
 * DATOS DEL ESTUDIO
 * ------------------------------------------------------------------
 * Único lugar donde se cargan los datos de contacto.
 * Mientras un dato sea `null`:
 *   - en desarrollo se ve como "Pendiente de configurar";
 *   - en producción directamente no se muestra.
 */
type SiteConfig = {
  name: string;
  partners: string;
  fullName: string;
  description: string;
  /** Formato internacional, solo dígitos. Ej.: "54911XXXXXXXX" */
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  /** Una línea por franja horaria. */
  hours: string[] | null;
  social: { label: string; url: string }[];
};

export const site: SiteConfig = {
  name: "Legal Libra",
  partners: "Toledo | Tambourindeguy",
  fullName: "Legal Libra – Toledo | Tambourindeguy",
  description:
    "Estudio jurídico orientado al asesoramiento y la representación legal, con especialidad en derecho penal.",
  whatsapp: "5491123880464",
  email: null,
  address: null,
  hours: null,
  social: [],
};

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** URL pública, sin barra final. Se define con NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const showPending = process.env.NODE_ENV !== "production";

export const navigation = [
  { label: "Inicio", href: "/#inicio" },
  { label: "El estudio", href: "/#estudio" },
  { label: "Áreas de práctica", href: "/#areas" },
  { label: "Derecho penal", href: "/#derecho-penal" },
  { label: "Preguntas frecuentes", href: "/#preguntas" },
  { label: "Contacto", href: "/#contacto" },
];
