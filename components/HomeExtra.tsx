import Link from "next/link";
import { MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { IMG, HOME_GALLERY } from "@/lib/images";
import { Gallery } from "./Photo";
import { AREAS, FAQS } from "@/lib/data";
import { Faq, faqLd, Ld, wrap } from "./PageParts";

export function HomeAreas() {
  return (
    <section className={`${wrap} py-12`}>
      <p className="text-center text-xs font-semibold tracking-wide text-accent">AREAS WE SERVE</p>
      <h2 className="mt-2 text-center text-3xl font-bold text-ink">Plumbers in Your Part of Dubai</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-ink/65">From high-rise apartments in the Marina to family villas in Mirdif, our plumbers cover every major community.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {AREAS.map((a) => (
          <Link key={a.slug} href={`/areas/${a.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-ink hover:border-brand hover:text-brand">
            <MapPin size={14} className="text-accent" /> {a.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HomeFaq() {
  const items = FAQS.slice(0, 8);
  return (
    <section className={`${wrap} max-w-3xl py-12`}>
      <Ld data={faqLd(items)} />
      <h2 className="mb-6 text-center text-3xl font-bold text-ink">Frequently Asked Questions</h2>
      <Faq items={items} />
      <p className="mt-4 text-center text-sm"><Link href="/faq" className="font-semibold text-brand underline">See all questions</Link></p>
    </section>
  );
}

export function HomeAbout() {
  return (
    <section className="bg-[#fbf9f4] py-12">
      <div className={`${wrap} max-w-4xl space-y-4 text-ink/70`}>
        <h2 className="text-3xl font-bold text-ink">Dubai’s Rapid Response Plumbing Service</h2>
        <p>Rapid Plumbers Dubai, operated by <a href={SITE.operatorUrl} target="_blank" rel="noopener" className="font-semibold text-brand underline">Top Tier Technical Services</a>, connects homes and businesses with licensed, background-checked plumbers who arrive on time and fix problems properly. Whether it’s a dripping tap, a blocked drain, a hidden leak or a burst pipe at 2 a.m., we have a plumber for it.</p>
        <p>We keep pricing clear — labour and spare parts are explained before work begins — and we test every repair before we leave. Our team works across villas, apartments, offices and shops in every major Dubai community, with 24/7 availability for emergencies.</p>
        <p>Explore our <Link href="/services" className="font-semibold text-brand underline">plumbing services</Link>, check the <Link href="/areas" className="font-semibold text-brand underline">areas we cover</Link>, or <Link href="/contact" className="font-semibold text-brand underline">contact us</Link> to book a plumber today.</p>
      </div>
    </section>
  );
}

export function HomeGallery() {
  return (
    <section className={`${wrap} py-12`}>
      <p className="text-center text-xs font-semibold tracking-wide text-accent">OUR WORK</p>
      <h2 className="mt-2 text-center text-3xl font-bold text-ink">Plumbing Jobs We Handle Every Day</h2>
      <div className="mt-8"><Gallery cols="sm:grid-cols-4" items={HOME_GALLERY.map((k) => IMG[k])} suffix=" in Dubai" /></div>
    </section>
  );
}
