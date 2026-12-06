import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * A home é uma página só, então o sitemap lista a home e a política de
 * privacidade. /diagnostico, /ferramentas e /servicos (e filhas) seguem
 * acessíveis por URL, mas estão com noindex e fora do sitemap.
 * `/obrigado` fica de fora de propósito: é página de conversão, não de busca.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE.url}/privacidade`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
