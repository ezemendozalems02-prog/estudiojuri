"use client";

import { useState } from "react";

/** Google Maps se carga recién cuando la persona lo pide. */
export function MapEmbed({ address }: { address: string }) {
  const [open, setOpen] = useState(false);
  const query = encodeURIComponent(address);

  if (open) {
    return (
      <iframe
        title={`Mapa: ${address}`}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        className="mt-2 aspect-4/3 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <span className="flex flex-wrap gap-x-7 gap-y-2">
      <button type="button" onClick={() => setOpen(true)} className="link-line pb-0.5">
        Ver mapa
      </button>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${query}`}
        target="_blank"
        rel="noopener noreferrer"
        className="link-line pb-0.5"
      >
        Abrir en Google Maps
      </a>
    </span>
  );
}
