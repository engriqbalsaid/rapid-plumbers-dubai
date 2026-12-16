import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, Faq, HowSteps, WhyUs, faqLd, Ld, wrap } from "@/components/PageParts";
import { ServiceIcon } from "@/components/ServiceIcon";
import { AreaPills } from "@/components/AreaPills";
import { SERVICES, AREAS, AREA_ALIAS } from "@/lib/data";
import { IMG, areaImages } from "@/lib/images";
import { Gallery } from "@/components/Photo";
import { AREA_EXTRA } from "@/lib/content";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) return {};
  const alias = AREA_ALIAS[a.slug];
  const shown = alias ?? a.name;
  // "Dubai Marina, Dubai" reads badly in a search result, so only add the city when the name lacks it.
  const title = `Plumber in ${shown}${shown.includes("Dubai") ? "" : ", Dubai"}`;
  const description = AREA_EXTRA[a.slug]?.metaDescription ?? `Plumber in ${a.name}${alias ? ` (${alias})` : ""}: plumbing services, emergency call-outs, leak repair, drain unblocking and water heaters. Call ${SITE.phone}.`;
  const photo = IMG[areaImages(a.slug, AREAS.indexOf(a))[0]];
  return withSeoOverride(`/areas/${a.slug}`, {
    title,
    description,
    alternates: { canonical: `/areas/${a.slug}` },
    openGraph: { title, description, url: `/areas/${a.slug}`, images: [{ url: photo.src, alt: photo.alt }] },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) notFound();
  const x = AREA_EXTRA[a.slug];
  const faqs: [string, string][] = [
    [`What are your opening hours in ${a.name}?`, `We work in ${a.name} from 8 AM to 8 PM, seven days a week. Call or WhatsApp ${SITE.phone}, tell us the problem and we confirm when a plumber can reach you.`],
    [`Do you offer emergency plumbers in ${a.name}?`, `Yes. We take emergency calls for ${a.name} from 8 AM to 8 PM, seven days a week.`],
    [`What plumbing jobs do you handle in ${a.name}?`, `Everything from leaking taps and blocked drains to water heater installation and hidden leak detection, in ${x.homes} and offices.`],
    [`How do I book a plumber in ${a.name}?`, `Message us on WhatsApp or call ${SITE.phone}, tell us the problem and we’ll confirm a time.`],
    [`Do I pay for spare parts separately in ${a.name}?`, "Yes. Spare parts are charged at market rates and we confirm the cost before fitting them."],
    [`Are your plumbers background-checked?`, "Yes. Every plumber is vetted and trained before working in your home."],
    ...(x.faqs ?? []),
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: `${SITE.name} — ${a.name}`,
    url: `${SITE.url}/areas/${a.slug}`,
    telephone: SITE.phone,
    areaServed: { "@type": "Place", name: `${a.name}, Dubai` },
  };
  return (
    <Shell>
      <Ld data={ld} />
      <Ld data={faqLd(faqs)} />
      <PageHero title={`Plumber in ${a.name}${a.name.includes("Dubai") ? "" : ", Dubai"}`} sub={`Fast, licensed plumbers serving ${a.name} residents and businesses.`} crumbs={[["Areas", "/areas"], [a.name]]} />
      <section className={`${wrap} py-12`}>
        <div className="max-w-3xl space-y-4 text-ink/75">
          <p className="text-lg">{x.blurb}</p>
          {x.details?.map((d) => <p key={d.slice(0, 32)}>{d}</p>)}
          {x.sections?.map((sec) => (
            <div key={sec.heading} className="space-y-2 pt-2">
              <h2 className="text-xl font-bold text-ink">{sec.heading}</h2>
              <p>{sec.body}</p>
            </div>
          ))}
          <p>Whether you live in {a.name} or run a business there, Rapid Plumbers Dubai is a call away. We regularly work in {x.homes}, and our plumbers arrive with the tools and common parts to fix most problems in a single visit, with the price confirmed before we start.</p>
        </div>
        <p className="mt-4 max-w-3xl text-ink/75">
          Need a new geyser in {a.name}? See our <Link href="/services/water-heater-installation" className="font-medium text-brand hover:underline">water heater installation and replacement</Link>. For a burst pipe, a bad leak or a blocked drain that cannot wait, call our <Link href="/services/emergency-plumber" className="font-medium text-brand hover:underline">emergency plumber</Link> service.
        </p>
        <h2 className="mt-12 text-2xl font-bold text-ink">Common plumbing jobs in {a.name}</h2>
        <ul className="mt-4 grid max-w-3xl gap-3 sm:grid-cols-2">
          {x.issues.map((i) => (<li key={i} className="flex items-center gap-2 text-sm font-medium text-ink/80"><CheckCircle2 size={18} className="shrink-0 text-accent" /> {i}</li>))}
        </ul>
        <h2 className="mt-12 text-2xl font-bold text-ink">Recent plumbing jobs in {a.name}</h2>
        <div className="mt-6 max-w-3xl"><Gallery items={areaImages(a.slug, AREAS.indexOf(a)).map((k) => IMG[k])} suffix={` in ${a.name}, Dubai`} /></div>
        <h2 className="mt-12 text-2xl font-bold text-ink">Plumbing services in {a.name}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-start gap-3 rounded-xl border border-black/5 bg-white p-4 shadow-sm hover:shadow-md">
              <ServiceIcon name={s.icon} className="mt-0.5 shrink-0 text-brand" />
              <span><span className="block text-sm font-semibold text-ink">{s.name}</span><span className="block text-xs text-ink/60">{s.short}</span></span>
            </Link>
          ))}
        </div>
        <h2 className="mb-4 mt-12 text-2xl font-bold text-ink">Questions about plumbers in {a.name}</h2>
        <div className="max-w-3xl"><Faq items={faqs} /></div>
        <h2 className="mt-12 text-2xl font-bold text-ink">Nearby areas we cover</h2>
        <div className="mt-5"><AreaPills exclude={a.slug} /></div>
      </section>
      <HowSteps />
      <WhyUs />
      <BookBand heading={`Book a plumber in ${a.name}`} />
    </Shell>
  );
}
