import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-content-center justify-items-center bg-navy px-6 py-32 text-center text-white">
      <LogoMark className="size-24 text-gold" />
      <h1 className="title-lg mt-8">No encontramos esta página</h1>
      <p className="mt-5 max-w-md text-white/85">
        Es posible que la dirección haya cambiado. Desde el inicio podés ver las áreas de práctica y los
        medios de contacto.
      </p>
      <Link href="/" className={`${button.gold} mt-9`}>
        Volver al inicio
      </Link>
    </section>
  );
}
