import { site } from "@/config/site";

/**
 * Isotipo vectorial: balanza y laureles. Usa `currentColor`.
 * Para usar el logo original del estudio, reemplazar el contenido del <svg>
 * (y src/app/icon.svg, apple-icon.png y opengraph-image.png).
 */
const leaves = Array.from({ length: 11 }, (_, i) => {
  const angle = 98 + i * 10.5;
  const rad = (angle * Math.PI) / 180;
  const size = (1.05 - i * 0.035).toFixed(2);
  const x = (60 + 47 * Math.cos(rad)).toFixed(2);
  const y = (61 + 47 * Math.sin(rad)).toFixed(2);
  const turn = (side: number) => (angle + 180 + side * 34).toFixed(1);
  return [-1, 1].map((side) => `translate(${x} ${y}) rotate(${turn(side)}) scale(${size})`);
}).flat();

export function LogoMark({ className }: { className?: string }) {
  const laurel = (
    <>
      <path d="M53.5 107.6A47 47 0 0 1 17.6 41" fill="none" stroke="currentColor" strokeWidth="1" />
      {leaves.map((transform) => (
        <path key={transform} transform={transform} d="M0 0C3.1-3 3.2-8.4 0-12.5-3.2-8.4-3.1-3 0 0Z" fill="currentColor" />
      ))}
    </>
  );

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {laurel}
      <g transform="matrix(-1 0 0 1 120 0)">{laurel}</g>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 25v60M50 89h20M54 85h12" />
        <path d="M34 37c9 0 15-5 26-5s17 5 26 5" strokeWidth="2" />
        <path d="M34 37 25 61h18L34 37ZM86 37l-9 24h18l-9-24Z" strokeWidth="1.1" />
      </g>
      <g fill="currentColor">
        <circle cx="60" cy="21.5" r="3.4" />
        <circle cx="60" cy="32" r="2.6" />
        <path d="M23.5 61h21c-1.4 5-5.5 7.5-10.5 7.5S24.9 66 23.5 61ZM75.5 61h21c-1.4 5-5.5 7.5-10.5 7.5S76.9 66 75.5 61Z" />
        <path d="M58.6 42h2.8l1.2 38h-5.2Z" />
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="size-13 shrink-0 text-gold" />
      <span className="flex flex-col gap-1">
        <span className="font-serif text-[1.4rem] leading-none font-semibold tracking-[0.13em] whitespace-nowrap uppercase">
          {site.name}
        </span>
        <span className="text-[0.58rem] leading-none font-medium tracking-[0.17em] whitespace-nowrap text-gold-light uppercase">
          {site.partners}
        </span>
      </span>
    </span>
  );
}
