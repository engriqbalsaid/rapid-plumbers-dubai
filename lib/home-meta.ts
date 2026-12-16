import type { Metadata } from "next";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

// The home page's share card. The layout uses it as the default for every page; the home page passes it to
// withSeoOverride() so an approved home title and description also reach the share card.
export const HOME_OPEN_GRAPH: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  url: SITE.url,
  siteName: SITE.name,
  title: "Plumber in Dubai | Rapid Plumbers Dubai",
  description: "Plumbers across Dubai for emergencies, leaks, blocked drains and water heaters, open 8 AM to 8 PM every day.",
  locale: "en_AE",
  images: [{ url: IMG.hero.src, alt: IMG.hero.alt }],
};

export const HOME_TWITTER: NonNullable<Metadata["twitter"]> = { card: "summary_large_image", images: [IMG.hero.src] };
