import { Reveal } from "@/components/ui/motion";
import { WhatsAppLink } from "@/components/ui/whatsapp";
import { faqs } from "@/content/home";
import { faqJsonLd, JsonLd } from "@/lib/json-ld";

export function Faq() {
  return (
    <section id="preguntas" data-wa="preguntas" className="on-light section-y bg-paper">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <h2 className="title-lg text-navy">Preguntas frecuentes</h2>
            <p className="mt-6 max-w-sm text-ink-soft">
              Si tu duda no está en la lista,{" "}
              <WhatsAppLink
                context="preguntas"
                className="font-semibold text-navy underline decoration-gold underline-offset-4 hover:decoration-navy"
              >
                escribinos
              </WhatsAppLink>
              .
            </p>
          </Reveal>
        </div>
        <div className="border-t border-navy/25 lg:col-span-8">
          {faqs.map((faq) => (
            <details key={faq.question} name="faq" className="faq group border-b border-navy/25">
              <summary className="flex list-none items-center justify-between gap-6 py-6 font-serif text-[1.45rem] leading-snug font-medium text-navy transition-colors hover:text-gold-ink sm:text-[1.65rem]">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="relative size-5 shrink-0 text-gold-ink before:absolute before:top-1/2 before:h-px before:w-full before:bg-current after:absolute after:left-1/2 after:h-full after:w-px after:bg-current after:transition-transform after:duration-500 group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-2xl pr-10 pb-8 text-ink-soft">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
