import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { Hero, Services, About, How, Reviews, Popular, Promise, CTA } from "@/components/Sections";
import { HomeAreas, HomeFaq, HomeAbout, HomeGallery } from "@/components/HomeExtra";
import { Ld } from "@/components/PageParts";
import { serviceListLd } from "@/lib/schema";
import { HOME_OPEN_GRAPH, HOME_TWITTER } from "@/lib/home-meta";
import { withSeoOverride } from "@/lib/seo-overrides";


// The title and description come from the layout unless the SEO dashboard approved new ones for "/".
export const metadata: Metadata = withSeoOverride("/", { openGraph: HOME_OPEN_GRAPH, twitter: HOME_TWITTER });

export default function Home() {
  return (
    <>
      <Ld data={serviceListLd()} />
      <Shell>
        <Hero />
        <Services />
        <About />
        <How />
        <Reviews />
        <Popular />
        <Promise />
        <HomeGallery />
        <HomeAreas />
        <HomeAbout />
        <HomeFaq />
        <CTA />
      </Shell>
    </>
  );
}
