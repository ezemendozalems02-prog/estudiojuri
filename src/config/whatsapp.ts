import { site } from "./site";

/** Mensaje inicial según la sección o página desde donde se abre WhatsApp. */
export const whatsappMessages = {
  general: "Hola, quisiera realizar una consulta al estudio Legal Libra.",
  estudio: "Hola, estuve viendo el sitio de Legal Libra y quisiera hacer una consulta.",
  areas: "Hola, quisiera saber si el estudio Legal Libra puede asesorarme en un asunto.",
  proceso: "Hola, quisiera coordinar una primera consulta con el estudio Legal Libra.",
  preguntas: "Hola, tengo una duda sobre cómo realizar una consulta en Legal Libra.",
  "derecho-penal": "Hola, quisiera consultar al estudio Legal Libra por un asunto penal.",
  "derecho-civil-y-comercial":
    "Hola, quisiera consultar al estudio Legal Libra por un asunto civil o comercial.",
  "derecho-de-familia":
    "Hola, quisiera consultar al estudio Legal Libra por un asunto de familia.",
  "derecho-administrativo-y-consumidor":
    "Hola, quisiera consultar al estudio Legal Libra por un asunto administrativo o de consumo.",
  "asesoramiento-institucional":
    "Hola, quisiera consultar al estudio Legal Libra por asesoramiento institucional.",
} as const;

export type WhatsAppContext = keyof typeof whatsappMessages;

/** `null` si todavía no se cargó el número en config/site.ts. */
export function whatsappUrl(context: WhatsAppContext = "general") {
  const number = site.whatsapp?.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessages[context])}`;
}
