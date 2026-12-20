"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/whatsapp";
import type { WhatsAppContext } from "@/config/whatsapp";

/** El mensaje cambia según la sección visible (atributo `data-wa`). */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [context, setContext] = useState<WhatsAppContext>("general");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setContext((entry.target as HTMLElement).dataset.wa as WhatsAppContext);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-wa]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      className="rise fixed right-4 bottom-4 z-40 sm:right-7 sm:bottom-7"
      style={{ "--d": "0.6s", viewTransitionName: "floating-whatsapp" } as React.CSSProperties}
    >
      <WhatsAppLink
        context={context}
        className="group flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_6px_20px_rgb(16_26_57/0.28)] transition-transform duration-300 hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
        <span className="pointer-events-none absolute right-full mr-3 translate-x-2 bg-navy-deep px-4 py-2.5 text-[0.82rem] font-medium whitespace-nowrap text-white opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
          ¿Necesitás asesoramiento?
        </span>
      </WhatsAppLink>
    </div>
  );
}
