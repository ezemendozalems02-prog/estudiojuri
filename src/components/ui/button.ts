const base =
  "group inline-flex min-h-13 items-center justify-center gap-3 border px-6 py-3.5 text-center text-[0.75rem] leading-snug font-semibold tracking-[0.11em] uppercase transition-colors duration-300 sm:px-8";

/** Clases compartidas por enlaces y botones. */
export const button = {
  gold: `${base} border-gold bg-gold text-navy-deep hover:border-gold-light hover:bg-gold-light`,
  ghost: `${base} border-white/45 text-white hover:border-gold hover:bg-white/5 hover:text-gold-light`,
  navy: `${base} border-navy bg-navy text-white hover:border-royal hover:bg-royal`,
};
