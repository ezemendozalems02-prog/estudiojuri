"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Arrow } from "@/components/ui/arrow";
import { button } from "@/components/ui/button";
import {
  contactAreas,
  contactSchema,
  toFieldErrors,
  type ContactArea,
  type ContactErrors,
} from "@/lib/contact-schema";

type Status = "idle" | "sending" | "sent" | "simulated";
type FieldName = keyof ContactErrors;

const controlProps = (name: FieldName, errors: ContactErrors) => ({
  id: name,
  name,
  required: true,
  "aria-invalid": Boolean(errors[name]),
  "aria-describedby": errors[name] ? `${name}-error` : undefined,
});

function FieldError({ name, errors }: { name: FieldName; errors: ContactErrors }) {
  if (!errors[name]) return null;
  return (
    <p id={`${name}-error`} className="mt-2 text-sm text-error">
      {errors[name]}
    </p>
  );
}

function Field({
  name,
  label,
  errors,
  className,
  children,
}: {
  name: FieldName;
  label: string;
  errors: ContactErrors;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-[0.88rem] font-medium text-navy">
        {label}
      </label>
      {children}
      <FieldError name={name} errors={errors} />
    </div>
  );
}

export function ContactForm({ defaultArea }: { defaultArea?: ContactArea }) {
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failure, setFailure] = useState("");
  const done = status === "sent" || status === "simulated";

  useEffect(() => {
    if (done) confirmation.current?.focus();
  }, [done]);

  function showErrors(next: ContactErrors) {
    flushSync(() => setErrors(next));
    form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }

  function clearError(event: React.FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement;
    if (errors[name as FieldName]) setErrors({ ...errors, [name]: undefined });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = contactSchema.safeParse({ ...raw, privacidad: raw.privacidad === "on" });
    setFailure("");
    if (!parsed.success) {
      showErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: raw.website }),
      });
      const result = await response.json();
      if (response.ok) {
        setStatus(result.simulated ? "simulated" : "sent");
        return;
      }
      if (result.errors) showErrors(result.errors);
      else setFailure(result.error);
    } catch {
      setFailure("No pudimos enviar tu consulta. Revisá tu conexión e intentá nuevamente.");
    }
    setStatus("idle");
  }

  if (done) {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="border-t border-gold pt-8 outline-none">
        <p className="font-serif text-4xl text-navy">Recibimos tu consulta.</p>
        <p className="mt-4 max-w-md text-ink-soft">
          Gracias por escribirnos. El estudio se va a comunicar con vos por los medios que indicaste.
        </p>
        {status === "simulated" && (
          <p className="mt-4 text-sm text-error">
            Modo desarrollo: el mensaje no se envió. Configurá el correo o el backend en .env.local.
          </p>
        )}
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 py-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    // method="post" evita que los datos terminen en la URL si el JS aún no cargó.
    <form ref={form} method="post" action="/api/contacto" onSubmit={handleSubmit} onInput={clearError} noValidate>
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        <Field name="nombre" label="Nombre y apellido" errors={errors} className="sm:col-span-2">
          <input {...controlProps("nombre", errors)} autoComplete="name" maxLength={100} className="field" />
        </Field>
        <Field name="telefono" label="Teléfono" errors={errors}>
          <input
            {...controlProps("telefono", errors)}
            type="tel"
            autoComplete="tel"
            maxLength={30}
            className="field"
          />
        </Field>
        <Field name="email" label="Correo electrónico" errors={errors}>
          <input
            {...controlProps("email", errors)}
            type="email"
            autoComplete="email"
            maxLength={150}
            className="field"
          />
        </Field>
        <Field name="area" label="Área jurídica de interés" errors={errors} className="sm:col-span-2">
          <select {...controlProps("area", errors)} defaultValue={defaultArea ?? ""} className="field">
            <option value="" disabled>
              Seleccioná un área
            </option>
            {contactAreas.map((area) => (
              <option key={area.value} value={area.value}>
                {area.label}
              </option>
            ))}
          </select>
        </Field>
        <Field name="mensaje" label="Descripción de la consulta" errors={errors} className="sm:col-span-2">
          <textarea {...controlProps("mensaje", errors)} rows={4} maxLength={3000} className="field resize-y" />
        </Field>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label>
          No completar
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-8">
        <div className="flex items-start gap-3 text-[0.92rem]">
          <input
            {...controlProps("privacidad", errors)}
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-navy"
          />
          <p>
            <label htmlFor="privacidad">Leí y acepto la</label>{" "}
            <Link
              href="/politica-de-privacidad"
              target="_blank"
              className="text-navy underline decoration-gold underline-offset-4"
            >
              política de privacidad
            </Link>
            .
          </p>
        </div>
        <FieldError name="privacidad" errors={errors} />
      </div>

      <p role="alert" className="mt-6 text-error empty:hidden">
        {failure}
      </p>
      <button
        type="submit"
        disabled={status === "sending"}
        className={`${button.navy} mt-8 w-full disabled:opacity-60 sm:w-auto`}
      >
        {status === "sending" ? "Enviando…" : "Enviar consulta"} <Arrow />
      </button>
    </form>
  );
}
