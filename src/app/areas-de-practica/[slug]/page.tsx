import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import areaImage from "@/assets/areas.jpg";
import { LineIcon } from "@/components/brand/area-icons";
import { Contact } from "@/components/sections/contact";
import { Arrow } from "@/components/ui/arrow";
import { button } from "@/components/ui/button";
import { ParallaxImage, Reveal } from "@/components/ui/motion";
import { WhatsAppLink } from "@/components/ui/whatsapp";
import { areaHref, areas, getArea } from "@/content/areas";
import { areaJsonLd, JsonLd } from "@/lib/json-ld";

type Props = PageProps<"/areas-de-practica/[slug]">;

/** Todo estático: un área inexistente u oculta responde 404. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return areas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).slug);
  if (!area) return {};
  return { title: area.seo.title, description: area.seo.description };
}

export default async function AreaPage({ params }: Props) {
  const area = getArea((await params).slug);
  if (!area) notFound();
  const others = areas.filter((other) => other.slug !== area.slug);

  return (
    <>
      <JsonLd data={areaJsonLd(area)} />

      <section data-wa={area.slug} className="relative isolate overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0 -z-10">
          <ParallaxImage src={areaImage} alt="" sizes="100vw" preload />
          <div className="absolute inset-0 bg-linear-to-r from-navy-deep via-navy-deep/85 to-navy-deep/45" />
        </div>
        <div className="shell pt-36 pb-20 lg:pt-48 lg:pb-28">
          <nav aria-label="Migas de pan" className="rise text-[0.85rem] text-white/75">
            <Link href="/" className="link-line pb-0.5 hover:text-white">
              Inicio
            </Link>
            <span aria-hidden="true" className="px-3 text-gold">
              /
            </span>
            <Link href="/#areas" className="link-line pb-0.5 hover:text-white">
              Áreas de práctica
            </Link>
          </nav>
          <h1
            className="rise mt-8 max-w-[16ch] text-[clamp(2.7rem,6.4vw,5.75rem)] leading-[0.98] tracking-[-0.015em]"
            style={{ "--d": "0.1s" } as React.CSSProperties}
          >
            {area.name}
          </h1>
          <p
            className="rise mt-8 max-w-xl text-lg text-white/88"
            style={{ "--d": "0.22s" } as React.CSSProperties}
          >
            {area.intro}
          </p>
          <div className="rise mt-10" style={{ "--d": "0.34s" } as React.CSSProperties}>
            <WhatsAppLink context={area.slug} className={button.gold}>
              Consultar por esta área <Arrow />
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section data-wa={area.slug} className="on-light section-y bg-paper">
        <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="title-lg mb-10 text-navy">Servicios</h2>
            <ul className="border-b border-navy/20">
              {area.services.map((service) => (
                <li key={service.title} className="border-t border-navy/20">
                  <Reveal className="grid gap-x-8 gap-y-2 py-8 sm:grid-cols-2">
                    <h3 className="text-[1.6rem] leading-[1.15] text-navy">{service.title}</h3>
                    <p className="text-ink-soft">{service.description}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <div className="border border-gold bg-white p-8 sm:p-10 lg:sticky lg:top-28">
              <LineIcon name={area.icon} className="size-14 text-gold-ink" />
              <h2 className="mt-7 text-[2rem] text-navy">Para la primera consulta</h2>
              <p className="mt-3 text-ink-soft">Si la tenés, conviene reunir esta información:</p>
              <ul className="mt-5 space-y-4">
                {area.prepare.map((item) => (
                  <li key={item} className="relative pl-7 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-4 before:bg-gold">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section data-wa="areas" className="bg-navy text-white">
          <div className="shell py-[clamp(4rem,7vw,6rem)]">
            <h2 className="text-[clamp(2rem,3.4vw,2.9rem)]">Otras áreas de práctica</h2>
            <ul className="mt-10 border-b border-white/18">
              {others.map((other) => (
                <li key={other.slug} className="border-t border-white/18">
                  <Link
                    href={areaHref(other)}
                    className="group flex items-center justify-between gap-6 py-5 font-serif text-[1.45rem] leading-tight transition-colors hover:text-gold-light sm:text-[1.7rem]"
                  >
                    {other.name}
                    <Arrow className="text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Contact context={area.slug} defaultArea={area.contactArea} />
    </>
  );
}
