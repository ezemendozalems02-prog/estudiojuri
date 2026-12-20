import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { areaHref, areas } from "@/content/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...areas.map((area) => ({ url: `${siteUrl}${areaHref(area)}`, priority: 0.8 })),
    { url: `${siteUrl}/politica-de-privacidad`, priority: 0.2 },
    { url: `${siteUrl}/aviso-legal`, priority: 0.2 },
  ];
}
