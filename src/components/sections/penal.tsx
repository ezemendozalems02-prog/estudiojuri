import Link from "next/link";
import penalImage from "@/assets/penal.jpg";
import { Arrow } from "@/components/ui/arrow";
import { button } from "@/components/ui/button";
import { DrawnLine, ParallaxImage, Reveal } from "@/components/ui/motion";
import { WhatsAppLink } from "@/components/ui/whatsapp";
import { areaHref, penalArea } from "@/content/areas";

export function Penal() {
  if (!penalArea) return null;

  return (
    <section
      id="derecho-penal"
      data-wa="derecho-penal"
      className="relative overflow-hidden bg-navy text-white"
    >
      <div className="relative isolate">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[58%]">
          <ParallaxImage src={penalImage} alt="" sizes="(min-width: 1024px) 58vw, 100vw" />
          <div className="absolute inset-0 bg-navy/60 lg:bg-navy/15" />
          <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/30 to-navy/0 lg:bg-linear-to-r lg:via-navy/35" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy to-navy/0" />
        </div>
        <div className="shell flex min-h-[36rem] flex-col justify-end pt-32 pb-16 lg:min-h-[46rem] lg:pb-24">
          <Reveal>
            <h2 className="text-[clamp(3.6rem,11.5vw,10.5rem)] leading-[0.86] tracking-[-0.02em]">
              DERECHO <br />
              <span className="text-gold-light">PENAL</span>
            </h2>
          </Reveal>
          <DrawnLine className="my-9 w-40" />
          <Reveal>
            <p className="max-w-[26ch] font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.22] text-balance">
              Cada situación requiere análisis, estrategia y una defensa jurídica responsable.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="shell pb-[clamp(5rem,9vw,8rem)]">
        <ul className="grid border-t border-l border-white/18 sm:grid-cols-2 lg:grid-cols-3">
          {penalArea.services.map((service) => (
            <li
              key={service.title}
              className="relative border-r border-b border-white/18 p-7 transition-colors duration-500 before:absolute before:inset-x-0 before:-top-px before:h-px before:origin-left before:scale-x-0 before:bg-gold before:transition-transform before:duration-700 hover:bg-royal/60 hover:before:scale-x-100 lg:p-10"
            >
              <h3 className="text-[1.6rem] leading-[1.15]">{service.title}</h3>
              <p className="mt-4 text-[0.95rem] text-white/80">{service.description}</p>
            </li>
          ))}
        </ul>
        <Reveal className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <p className="max-w-xl text-white/85">{penalArea.intro}</p>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-9">
            <WhatsAppLink context="derecho-penal" className={button.gold}>
              Consultar por un asunto penal <Arrow />
            </WhatsAppLink>
            <Link href={areaHref(penalArea)} className="link-line pb-1 text-sm font-semibold text-gold-light">
              Ver el área completa
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
