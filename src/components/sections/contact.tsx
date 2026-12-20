import type { ReactNode } from "react";
import { MapEmbed } from "@/components/ui/map-embed";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/whatsapp";
import { showPending, site } from "@/config/site";
import type { WhatsAppContext } from "@/config/whatsapp";
import type { ContactArea } from "@/lib/contact-schema";
import { ContactForm } from "./contact-form";

/** Dato del estudio. Sin valor: aviso en desarrollo, oculto en producción. */
function Detail({ label, children }: { label: string; children: ReactNode }) {
  if (!children && !showPending) return null;
  return (
    <div className="border-t border-white/18 py-5">
      <dt className="text-[0.85rem] text-gold-light">{label}</dt>
      <dd className="mt-1 text-[1.02rem] text-white">
        {children || <span className="text-white/65 italic">Pendiente de configurar</span>}
      </dd>
    </div>
  );
}

export function Contact({
  context = "general",
  defaultArea,
}: {
  context?: WhatsAppContext;
  defaultArea?: ContactArea;
}) {
  const hasDetails = showPending || site.whatsapp || site.email || site.address || site.hours;

  return (
    <section id="contacto" data-wa={context} className="section-y bg-white">
      <div className="shell grid gap-y-14 lg:grid-cols-12">
        <div className="on-light lg:col-span-7 lg:pr-20">
          <Reveal>
            <h2 className="title-lg text-navy">Estamos para escucharte.</h2>
            <p className="mt-5 mb-12 max-w-lg text-ink-soft">
              Contanos brevemente tu situación y cómo podemos contactarte. Por tu privacidad, no incluyas
              datos sensibles en este primer mensaje.
            </p>
          </Reveal>
          <ContactForm defaultArea={defaultArea} />
        </div>

        {hasDetails && (
          <aside
            aria-label="Datos de contacto"
            className="self-start bg-navy p-7 text-white sm:p-11 lg:col-span-5"
          >
            <h3 className="text-[2rem]">Contacto directo</h3>
            {(site.whatsapp || showPending) && (
              <>
                <p className="mt-3 text-white/85">También podés escribirnos por WhatsApp.</p>
                <WhatsAppLink
                  context={context}
                  className="mt-7 flex min-h-13 items-center justify-center gap-3 border border-gold px-6 py-3.5 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  <WhatsAppIcon className="size-5" />
                  Escribir por WhatsApp
                </WhatsAppLink>
              </>
            )}
            <dl className="mt-9">
              <Detail label="WhatsApp">{site.whatsapp?.replace(/^549(11)(\d{4})(\d{4})$/, "+54 9 $1 $2-$3")}</Detail>
              <Detail label="Correo institucional">
                {site.email && (
                  <a href={`mailto:${site.email}`} className="link-line break-all">
                    {site.email}
                  </a>
                )}
              </Detail>
              <Detail label="Dirección">{site.address}</Detail>
              <Detail label="Horarios de atención">
                {site.hours?.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </Detail>
              <Detail label="Ubicación">{site.address && <MapEmbed address={site.address} />}</Detail>
            </dl>
          </aside>
        )}
      </div>
    </section>
  );
}
