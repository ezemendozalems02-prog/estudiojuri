"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "ll-analytics";
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return "no";
  }
};
const save = (value: "si" | "no") => {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  listeners.forEach((listener) => listener());
};

/** Google Analytics: solo con NEXT_PUBLIC_GA_ID y aceptación previa. */
export function Analytics() {
  const consent = useSyncExternalStore(subscribe, read, () => "pendiente");
  if (!gaId) return null;

  if (consent === "si") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
        <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${gaId}");`}</Script>
      </>
    );
  }
  if (consent !== null) return null;

  return (
    <section
      aria-label="Cookies de medición"
      className="fixed bottom-4 left-4 z-40 mr-24 max-w-sm border border-gold/40 bg-navy-deep p-5 text-sm text-white"
    >
      <p>¿Nos permitís usar cookies de medición para conocer el uso del sitio?</p>
      <div className="mt-3 flex gap-6 font-semibold text-gold-light">
        <button type="button" className="py-2 underline underline-offset-4" onClick={() => save("si")}>
          Aceptar
        </button>
        <button type="button" className="py-2 underline underline-offset-4" onClick={() => save("no")}>
          Rechazar
        </button>
      </div>
    </section>
  );
}
