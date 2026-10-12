import { Shell } from "@/components/Shell";
import { Hero, Services, About, How, Reviews, Popular, Promise, CTA } from "@/components/Sections";
import { HomeAreas, HomeFaq, HomeAbout, HomeGallery } from "@/components/HomeExtra";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  areaServed: "Dubai",
  parentOrganization: { "@type": "Organization", name: SITE.operator, url: SITE.operatorUrl },
  openingHours: "Mo-Su 00:00-23:59",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
