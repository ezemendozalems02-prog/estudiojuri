import ctaImage from "@/assets/cta.jpg";
import { Arrow } from "@/components/ui/arrow";
import { button } from "@/components/ui/button";
import { DrawnLine, ParallaxImage, Reveal } from "@/components/ui/motion";
import { WhatsAppLink } from "@/components/ui/whatsapp";

export function Cta() {
  return (
    <section data-wa="general" className="relative isolate overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10">
        <ParallaxImage src={ctaImage} alt="" sizes="100vw" />
        <div className="absolute inset-0 bg-navy/78" />
      </div>
      <div className="shell flex flex-col items-center py-[clamp(6.5rem,13vw,11rem)] text-center">
        <DrawnLine className="mb-10 w-24" />
        <Reveal>
          <h2 className="max-w-[18ch] text-[clamp(2.4rem,5.6vw,5rem)] leading-[1.02]">
            TU SITUACIÓN MERECE ATENCIÓN PROFESIONAL.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col items-center">
          <p className="mt-7 max-w-xl text-[1.06rem] text-white/90">
            Contactate con nuestro estudio para plantear tu consulta y conocer las alternativas jurídicas
            disponibles.
          </p>
          <WhatsAppLink className={`${button.gold} mt-10`}>
            Hablar con el estudio <Arrow />
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}
