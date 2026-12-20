import { Contact } from "@/components/sections/contact";
import { Cta } from "@/components/sections/cta";
import { Differentials } from "@/components/sections/differentials";
import { Faq } from "@/components/sections/faq";
import { Firm } from "@/components/sections/firm";
import { Hero } from "@/components/sections/hero";
import { Penal } from "@/components/sections/penal";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Process } from "@/components/sections/process";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Firm />
      <Penal />
      <PracticeAreas />
      <Process />
      <Differentials />
      <Faq />
      <Cta />
      <Contact />
    </>
  );
}
