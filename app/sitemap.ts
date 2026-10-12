import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES, AREAS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority: number) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const, priority });
  return [
    u("", 1), u("/services", 0.9), u("/areas", 0.8), u("/about", 0.6), u("/faq", 0.6), u("/contact", 0.7), u("/privacy-policy", 0.3), u("/terms-of-service", 0.3), u("/cookie-policy", 0.3),
    ...SERVICES.map((s) => u(`/services/${s.slug}`, 0.9)),
    ...AREAS.map((a) => u(`/areas/${a.slug}`, 0.8)),
  ];
}
