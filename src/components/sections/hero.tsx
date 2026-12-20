import Link from "next/link";
import heroImage from "@/assets/hero.jpg";
import { button } from "@/components/ui/button";
import { Arrow } from "@/components/ui/arrow";
import { ParallaxImage } from "@/components/ui/motion";
import { WhatsAppLink } from "@/components/ui/whatsapp";

const delay = (d: string) => ({ "--d": d }) as React.CSSProperties;
const concepts = ["Compromiso profesional", "Atención personalizada", "Estrategia jurídica"];

export function Hero() {
  return (
    <section
      id="inicio"
      data-wa="general"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-deep text-white"
    >
      <div className="absolute inset-0 -z-10">
        <ParallaxImage src={heroImage} alt="" sizes="100vw" preload className="object-[86%_50%] lg:object-[70%_50%]" />
        <div className="absolute inset-0 bg-linear-to-r from-navy-deep/80 via-navy-deep/65 to-navy-deep/40 lg:from-navy-deep lg:via-navy-deep/70 lg:to-navy-deep/0" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy-deep to-navy-deep/0" />
      </div>

      <div className="shell flex flex-1 flex-col justify-center pt-32 pb-12">
        <p
          className="rise text-[0.72rem] font-medium tracking-[0.2em] text-gold-light sm:text-[0.8rem]"
          style={delay("0s")}
        >
          LEGAL LIBRA <span className="px-1 text-gold">|</span> ESTUDIO JURÍDICO
        </p>
        <h1 className="mt-7 max-w-[17ch] text-[clamp(2.3rem,min(5.5vw,9.6vh),5.5rem)] leading-[1.02] tracking-[-0.01em]">
          <span className="rise block" style={delay("0.1s")}>
            DEFENDEMOS TUS DERECHOS.
          </span>{" "}
          <span className="rise block text-gold-light" style={delay("0.22s")}>
            ACOMPAÑAMOS TUS DECISIONES.
          </span>
        </h1>
        <p className="rise mt-7 max-w-lg text-[1.05rem] text-white/85 sm:text-lg" style={delay("0.36s")}>
          Compromiso jurídico, estrategia y atención profesional en cada etapa de tu proceso.
        </p>
        <div className="rise mt-9 flex flex-col gap-3.5 sm:flex-row" style={delay("0.48s")}>
          <WhatsAppLink className={button.gold}>
            Realizar una consulta <Arrow />
          </WhatsAppLink>
          <Link href="#estudio" className={button.ghost}>
            Conocé nuestro estudio
          </Link>
        </div>
      </div>

      <div className="rise shell" style={delay("0.65s")}>
        <div className="flex items-end justify-between border-t border-gold/40 py-6">
          <ul className="flex flex-col gap-x-12 gap-y-1.5 font-serif text-lg text-white/90 sm:flex-row sm:flex-wrap lg:text-xl">
            {concepts.map((concept) => (
              <li key={concept}>{concept}</li>
            ))}
          </ul>
          <a
            href="#estudio"
            aria-label="Descubrí más: bajar al contenido"
            className="hidden items-center gap-4 text-[0.82rem] text-white/80 hover:text-white md:flex"
          >
            Descubrí más
            <span className="relative -mb-6 h-14 w-px bg-white/20">
              <span className="scroll-cue absolute inset-0 bg-gold" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
