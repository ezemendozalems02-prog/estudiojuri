import Link from "next/link";
import { LineIcon } from "@/components/brand/area-icons";
import { Arrow } from "@/components/ui/arrow";
import { Reveal } from "@/components/ui/motion";
import { areaHref, areas, type Area } from "@/content/areas";

function AreaCard({ area, featured = false }: { area: Area; featured?: boolean }) {
  return (
    <Link
      href={areaHref(area)}
      className={`group relative flex h-full flex-col border p-7 transition-[border-color,box-shadow,translate] duration-500 ease-out-soft hover:-translate-y-1 sm:p-9 ${
        featured
          ? "border-navy bg-navy text-white hover:shadow-[0_18px_40px_rgb(23_36_76/0.22)] lg:p-12"
          : "border-line bg-white hover:border-gold hover:shadow-[0_14px_34px_rgb(23_36_76/0.09)]"
      }`}
    >
      <LineIcon name={area.icon} className={featured ? "size-20 text-gold" : "size-12 text-gold-ink"} />
      <h3
        className={
          featured
            ? "mt-auto pt-12 text-[clamp(2.4rem,4vw,3.5rem)] leading-none"
            : "mt-7 text-[1.65rem] leading-[1.12] text-navy"
        }
      >
        {area.name}
      </h3>
      <p className={`mt-4 text-[0.97rem] ${featured ? "max-w-sm text-white/85" : "text-ink-soft"}`}>
        {area.summary}
      </p>
      <ul
        className={`mt-6 mb-9 text-[0.9rem] ${
          featured ? "border-t border-white/18 text-white/85" : "space-y-1 text-ink"
        }`}
      >
        {area.services.map((service) => (
          <li key={service.title} className={featured ? "border-b border-white/18 py-3" : undefined}>
            {service.title}
          </li>
        ))}
      </ul>
      <span
        className={`flex items-center gap-4 text-[0.74rem] font-semibold tracking-[0.11em] uppercase ${
          featured ? "text-gold-light" : "mt-auto text-navy"
        }`}
      >
        <span className="link-line pb-1">Conocer servicios</span>
        <Arrow className={featured ? "" : "text-gold-ink"} />
      </span>
    </Link>
  );
}

export function PracticeAreas() {
  const [first, ...rest] = areas;
  if (!first) return null;

  return (
    <section id="areas" data-wa="areas" className="on-light section-y bg-paper">
      <div className="shell">
        <Reveal className="mb-14 grid items-end gap-x-16 gap-y-5 lg:mb-20 lg:grid-cols-2">
          <h2 className="title-lg text-navy">Áreas de práctica</h2>
          <p className="max-w-md font-serif text-[1.55rem] leading-snug text-royal lg:justify-self-end">
            Una mirada integral para abordar distintas necesidades jurídicas.
          </p>
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <AreaCard area={first} featured />
          </Reveal>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {rest.map((area, i) => (
              <li
                key={area.slug}
                className={rest.length % 2 && i === rest.length - 1 ? "sm:col-span-2" : undefined}
              >
                <Reveal delay={(i % 2) * 0.1} className="h-full">
                  <AreaCard area={area} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
