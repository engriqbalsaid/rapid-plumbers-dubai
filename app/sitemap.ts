import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES, AREAS } from "@/lib/data";
import { IMG, SERVICE_IMG, HOME_GALLERY, areaImages, type ImgKey } from "@/lib/images";

// Image sitemap entries (absolute URLs) so the work photos can rank in Google Images.
const imgs = (keys: ImgKey[]) => [...new Set(keys)].map((k) => `${SITE.url}${IMG[k].src}`);

const LAST_UPDATED = new Date("2026-10-13");

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly" = "monthly",
    images?: string[],
  ) => ({
    url: `${SITE.url}${path}`,
    lastModified: LAST_UPDATED,
    changeFrequency,
    priority,
    ...(images && { images }),
  });
  return [
    u("", 1, "weekly", imgs(["hero", "cta", "emergency", ...HOME_GALLERY])),
    u("/services", 0.9),
    ...SERVICES.map((s) => u(`/services/${s.slug}`, 0.9, "monthly", imgs([SERVICE_IMG[s.slug].main, ...SERVICE_IMG[s.slug].extra]))),
    u("/areas", 0.8),
    ...AREAS.map((a, i) => u(`/areas/${a.slug}`, 0.8, "monthly", imgs(areaImages(a.slug, i)))),
    u("/about", 0.6, "monthly", imgs(["about", "kitchenTap", "toiletCistern", "waterHeater", "drainMachine"])),
    u("/faq", 0.6),
    u("/contact", 0.7),
    u("/privacy-policy", 0.3, "yearly"),
    u("/terms-of-service", 0.3, "yearly"),
    u("/cookie-policy", 0.3, "yearly"),
  ];
}
