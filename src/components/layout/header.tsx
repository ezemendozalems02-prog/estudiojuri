"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "@/components/brand/logo";
import { button } from "@/components/ui/button";
import { ReadingProgress } from "@/components/ui/motion";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/whatsapp";
import { navigation, site } from "@/config/site";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const closeMenu = () => menu.current?.close();

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-navy/92 shadow-[0_1px_0_rgb(197_166_106/0.28)] backdrop-blur-md" : ""
      }`}
    >
      <div
        className={`shell flex items-center justify-between gap-6 transition-[padding] duration-500 ${
          scrolled ? "py-3" : "py-5 lg:py-6"
        }`}
      >
        <Link href="/" aria-label={`${site.name}, ir al inicio`}>
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-line pb-1 text-[0.84rem] font-medium hover:text-gold-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <WhatsAppLink
          className={`${button.gold} hidden! min-h-11! px-5! py-2.5! text-[0.68rem]! whitespace-nowrap xl:inline-flex!`}
        >
          Consultar con un abogado
        </WhatsAppLink>

        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          className="group -mr-2 grid size-12 place-content-center gap-2 justify-items-end xl:hidden"
        >
          <span className="h-px w-7 bg-current" />
          <span className="h-px w-5 bg-gold transition-[width] duration-300 group-hover:w-7" />
        </button>
      </div>
      <ReadingProgress />

      <dialog
        ref={menu}
        aria-label="Menú"
        className="menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy-deep text-white"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex items-center justify-between py-5">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Cerrar menú"
              className="relative -mr-2 size-12 before:absolute before:top-1/2 before:left-2.5 before:h-px before:w-7 before:rotate-45 before:bg-current after:absolute after:top-1/2 after:left-2.5 after:h-px after:w-7 after:-rotate-45 after:bg-gold"
            />
          </div>
          <nav aria-label="Menú móvil" className="my-auto py-6">
            <ul>
              {navigation.map((item, i) => (
                <li
                  key={item.href}
                  className="rise border-b border-white/12"
                  style={{ "--d": `${0.06 + i * 0.05}s` } as React.CSSProperties}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-3.5 font-serif text-[1.85rem] leading-tight hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <WhatsAppLink className={`${button.gold} w-full`} onClick={closeMenu}>
            <WhatsAppIcon className="size-4" />
            Consultar con un abogado
          </WhatsAppLink>
        </div>
      </dialog>
    </header>
  );
}
