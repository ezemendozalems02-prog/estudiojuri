import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="bg-navy text-white">
        <div className="shell pt-40 pb-16">
          <h1 className="rise title-lg">{title}</h1>
        </div>
      </div>
      <div className="on-light bg-paper">
        <div className="shell py-16 lg:py-24 [&_a]:text-navy [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:text-[1.8rem] [&_h2]:text-navy [&_p]:mb-4 [&_p]:max-w-[68ch]">
          {children}
        </div>
      </div>
    </>
  );
}
