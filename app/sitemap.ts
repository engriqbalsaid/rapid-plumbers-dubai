import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES, AREAS } from "@/lib/data";

const LAST_UPDATED = new Date("2026-10-13");

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE.url}${path}`,
    lastModified: LAST_UPDATED,
    changeFrequency,
    priority,
  });
  return [
    u("", 1, "weekly"),
    u("/services", 0.9),
    ...SERVICES.map((s) => u(`/services/${s.slug}`, 0.9)),
    u("/areas", 0.8),
    ...AREAS.map((a) => u(`/areas/${a.slug}`, 0.8)),
    u("/about", 0.6),
    u("/faq", 0.6),
    u("/contact", 0.7),
    u("/privacy-policy", 0.3, "yearly"),
    u("/terms-of-service", 0.3, "yearly"),
    u("/cookie-policy", 0.3, "yearly"),
  ];
}
