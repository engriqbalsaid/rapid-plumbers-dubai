import { Shell } from "@/components/Shell";
import { Hero, Services, About, How, Reviews, Popular, Promise, CTA } from "@/components/Sections";
import { HomeAreas, HomeFaq, HomeAbout, HomeGallery } from "@/components/HomeExtra";


export default function Home() {
  return (
    <>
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
