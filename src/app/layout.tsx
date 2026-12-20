import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Suspense } from "react";
import { Analytics } from "@/components/layout/analytics";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/layout/preloader";
import { MotionProvider } from "@/components/ui/motion";
import { site, siteUrl } from "@/config/site";
import { firmJsonLd, JsonLd } from "@/lib/json-ld";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

const title = "Legal Libra | Estudio jurídico Toledo Tambourindeguy";
const description =
  "Estudio jurídico con especialidad en derecho penal. Asesoramiento y representación en asuntos penales, civiles y comerciales, de familia, administrativos y de consumo.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Legal Libra" },
  description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "es_AR", siteName: site.fullName, url: "./" },
  twitter: { card: "summary_large_image" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#101a39" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Preloader />
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-60 -translate-y-24 bg-gold px-5 py-3 font-semibold text-navy-deep focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <MotionProvider>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <Suspense>
            <FloatingWhatsApp />
          </Suspense>
        </MotionProvider>
        <Analytics />
        <JsonLd data={firmJsonLd} />
      </body>
    </html>
  );
}
