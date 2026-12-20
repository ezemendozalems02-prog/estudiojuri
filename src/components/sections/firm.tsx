import firmImage from "@/assets/estudio.jpg";
import { DrawnLine, ParallaxImage, Reveal } from "@/components/ui/motion";
import { pillars } from "@/content/home";

export function Firm() {
  return (
    <section id="estudio" data-wa="estudio" className="on-light section-y bg-paper">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-4/3 lg:sticky lg:top-28 lg:aspect-4/5">
            <span
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-2/3 w-2/3 border border-gold lg:-bottom-6 lg:-left-6"
            />
            <ParallaxImage
              src={firmImage}
              alt="Estantes de libros de una biblioteca con iluminación cálida"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-16">
          <Reveal>
            <h2 className="title-lg max-w-[12ch] text-navy">El respaldo jurídico que necesitás.</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-9 max-w-xl space-y-4">
            <p className="font-serif text-2xl leading-snug text-royal">
              Legal Libra – Toledo | Tambourindeguy
            </p>
            <p className="text-[1.06rem] text-ink-soft">
              Somos un estudio jurídico orientado al asesoramiento y la representación legal, con un
              enfoque basado en el compromiso profesional, el análisis de cada situación y la búsqueda de
              soluciones jurídicas adecuadas.
            </p>
          </Reveal>

          <ol className="mt-14">
            {pillars.map((pillar, i) => (
              <li key={pillar.title}>
                <DrawnLine className="opacity-70" />
                <Reveal
                  delay={i * 0.08}
                  className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-7 sm:grid-cols-[4.5rem_13rem_1fr]"
                >
                  <span className="font-serif text-2xl text-gold-ink">0{i + 1}</span>
                  <h3 className="text-[1.75rem] text-navy">{pillar.title}</h3>
                  <p className="text-ink-soft max-sm:col-start-2">{pillar.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
