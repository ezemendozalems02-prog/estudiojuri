import { LineIcon } from "@/components/brand/area-icons";
import { Reveal } from "@/components/ui/motion";
import { differentials } from "@/content/home";

export function Differentials() {
  return (
    <section data-wa="estudio" className="bg-royal text-white">
      <div className="shell grid gap-x-20 gap-y-12 py-[clamp(4.5rem,8vw,7rem)] lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 className="text-[clamp(2.2rem,3.8vw,3.3rem)]">Así trabajamos con cada persona.</h2>
        </Reveal>
        <ul className="grid gap-12 sm:grid-cols-2 lg:col-span-8">
          {differentials.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={(i % 2) * 0.12} className="flex gap-6">
                <LineIcon name={item.icon} className="size-12 shrink-0 text-gold" />
                <div>
                  <h3 className="text-[1.55rem] leading-[1.15]">{item.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] text-white/85">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
