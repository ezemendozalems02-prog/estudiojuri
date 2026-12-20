import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { WhatsAppLink } from "@/components/ui/whatsapp";
import { navigation, site } from "@/config/site";
import { areaHref, areas } from "@/content/areas";

const linkClass = "link-line pb-0.5 text-white/80 hover:text-white";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-[0.92rem] text-white/80">
      <div className="shell grid gap-x-12 gap-y-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1.4fr_1fr]">
        <div>
          <LogoMark className="size-20 text-gold" />
          <p className="mt-5 font-serif text-3xl font-medium text-white">{site.name}</p>
          <p className="mt-1 text-[0.7rem] tracking-[0.16em] text-gold-light uppercase">{site.partners}</p>
          <p className="mt-5 max-w-xs">{site.description}</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="mb-5 text-xl text-gold-light">Navegación</h2>
          <ul className="space-y-2.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Áreas de práctica">
          <h2 className="mb-5 text-xl text-gold-light">Áreas de práctica</h2>
          <ul className="space-y-2.5">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link href={areaHref(area)} className={linkClass}>
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-5 text-xl text-gold-light">Contacto</h2>
          <ul className="space-y-2.5">
            <li>
              <WhatsAppLink className={linkClass}>WhatsApp</WhatsAppLink>
            </li>
            <li>
              <Link href="/#contacto" className={linkClass}>
                Formulario de consulta
              </Link>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                  {site.email}
                </a>
              </li>
            )}
            {site.address && <li>{site.address}</li>}
            {site.social.map((item) => (
              <li key={item.url}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell">
        <p className="border-t border-white/15 py-7 text-[0.82rem] leading-relaxed text-white/70">
          El contenido de este sitio tiene fines informativos y no constituye asesoramiento jurídico
          personalizado ni genera por sí mismo una relación profesional abogado-cliente.
        </p>
        <div className="flex flex-col gap-4 border-t border-white/15 pt-7 pb-24 text-[0.8rem] lg:flex-row lg:items-center lg:justify-between sm:pb-10 lg:pr-20">
          <p>
            <span className="tracking-[0.08em] text-white">LEGAL LIBRA | TOLEDO – TAMBOURINDEGUY</span>
            <br />© 2026. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            <li>
              <Link href="/politica-de-privacidad" className={linkClass}>
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link href="/aviso-legal" className={linkClass}>
                Aviso legal
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
