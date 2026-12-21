import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES, AREAS } from "@/lib/data";
import { IMG, SERVICE_IMG, HOME_GALLERY, areaImages, type ImgKey } from "@/lib/images";

// Image sitemap entries (absolute URLs) so the work photos can rank in Google Images.
const imgs = (keys: ImgKey[]) => [...new Set(keys)].map((k) => `${SITE.url}${IMG[k].src}`);

// Honest last-modified dates: the default is the original launch content; pages whose content
// changed later are listed with the date of that change (update when a page's content changes).
const LAST_UPDATED = new Date("2026-10-19");
const CHANGED = "2026-12-09"; // home, every service page (related-services links) and every area page (new title and links)
// Service pages whose content changed after CHANGED.
const SERVICE_CHANGED: Record<string, string> = {
  "toilet-repair": "2026-12-21",
  "drain-blockage-removal": "2026-12-21",
  "leak-detection": "2026-12-21",
  "jet-spray-installation": "2026-12-21",
  "water-heater-installation": "2026-12-21",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly" = "monthly",
    images?: string[],
  ) => ({
    url: `${SITE.url}${path}`,
    lastModified: SERVICE_CHANGED[path.replace("/services/", "")]
      ? new Date(SERVICE_CHANGED[path.replace("/services/", "")])
      : path === "" || path.startsWith("/services/") || path.startsWith("/areas/")
        ? new Date(CHANGED)
        : LAST_UPDATED,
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
