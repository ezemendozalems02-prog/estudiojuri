import { DrawnLine, Reveal } from "@/components/ui/motion";
import { steps } from "@/content/home";

export function Process() {
  return (
    <section id="enfoque" data-wa="proceso" className="on-light section-y border-t border-line bg-white">
      <div className="shell">
        <Reveal>
          <h2 className="title-lg max-w-[14ch] text-navy">Un proceso claro desde el primer contacto.</h2>
        </Reveal>
        <div className="relative mt-16 lg:mt-24">
          <DrawnLine className="absolute inset-x-0 top-2 max-lg:hidden" />
          <span aria-hidden="true" className="absolute top-2 bottom-0 left-2 w-px bg-gold/60 lg:hidden" />
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-10">
            {steps.map((step, i) => (
              <li key={step.title} className="relative pl-12 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 size-[17px] rounded-full border border-gold bg-white after:absolute after:inset-1 after:rounded-full after:bg-navy lg:relative lg:block"
                />
                <Reveal delay={i * 0.12}>
                  <span className="block font-serif text-5xl leading-none text-gold-ink lg:mt-9 lg:text-6xl">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-[1.75rem] text-navy">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-ink-soft">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
