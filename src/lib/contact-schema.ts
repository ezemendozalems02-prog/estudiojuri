import { z } from "zod";

export const contactAreas = [
  { value: "penal", label: "Derecho penal" },
  { value: "civil-comercial", label: "Civil y comercial" },
  { value: "familia", label: "Familia" },
  { value: "administrativo", label: "Administrativo" },
  { value: "consumidor", label: "Defensa del consumidor" },
  { value: "institucional", label: "Asesoramiento institucional" },
  { value: "otra", label: "Otra consulta" },
] as const;

export type ContactArea = (typeof contactAreas)[number]["value"];

const areaValues = contactAreas.map((a) => a.value) as [ContactArea, ...ContactArea[]];

/** Validación compartida entre el formulario y el servidor. */
export const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, "Ingresá tu nombre y apellido.")
    .max(100, "El nombre es demasiado largo."),
  telefono: z
    .string()
    .trim()
    .max(30, "Revisá el número de teléfono.")
    .regex(/^[+()\d\s.-]+$/, "Ingresá un teléfono válido, con código de área.")
    .refine((v) => v.replace(/\D/g, "").length >= 8, "Ingresá un teléfono válido, con código de área."),
  email: z.string().trim().max(150).pipe(z.email("Ingresá un correo electrónico válido.")),
  area: z.enum(areaValues, "Seleccioná un área."),
  mensaje: z
    .string()
    .trim()
    .min(15, "Contanos un poco más sobre tu consulta (mínimo 15 caracteres).")
    .max(3000, "El mensaje supera los 3000 caracteres."),
  privacidad: z.literal(true, "Necesitamos tu aceptación para poder responderte."),
});

export type ContactData = z.infer<typeof contactSchema>;
export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export function toFieldErrors(error: z.ZodError): ContactErrors {
  const errors: ContactErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactData;
    errors[key] ??= issue.message;
  }
  return errors;
}
