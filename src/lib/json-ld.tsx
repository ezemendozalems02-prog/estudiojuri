import { site, siteUrl } from "@/config/site";
import { areas, areaHref, type Area } from "@/content/areas";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const firmId = `${siteUrl}/#estudio-juridico`;

export const firmJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": firmId,
      name: site.fullName,
      url: siteUrl,
      description: site.description,
      image: `${siteUrl}/opengraph-image.png`,
      ...(site.whatsapp && { telephone: `+${site.whatsapp.replace(/\D/g, "")}` }),
      ...(site.email && { email: site.email }),
      ...(site.address && { address: site.address }),
      ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.url) }),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Áreas de práctica",
        itemListElement: areas.map((area) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: area.name, url: `${siteUrl}${areaHref(area)}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      url: siteUrl,
      name: site.name,
      inLanguage: "es-AR",
      publisher: { "@id": firmId },
    },
  ],
};

export const areaJsonLd = (area: Area) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: area.name,
      description: area.intro,
      url: `${siteUrl}${areaHref(area)}`,
      provider: { "@id": firmId, "@type": "LegalService", name: site.fullName },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: area.name, item: `${siteUrl}${areaHref(area)}` },
      ],
    },
  ],
});

export const faqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});
