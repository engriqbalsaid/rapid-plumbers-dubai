import { Shell } from "@/components/Shell";
import { Hero, Services, About, How, Reviews, Popular, Promise, CTA } from "@/components/Sections";
import { HomeAreas, HomeFaq, HomeAbout, HomeGallery } from "@/components/HomeExtra";
import { Ld } from "@/components/PageParts";
import { serviceListLd } from "@/lib/schema";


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
