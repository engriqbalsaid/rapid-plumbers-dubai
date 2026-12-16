import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, HowSteps, WhyUs, Faq, faqLd, Ld, wrap } from "@/components/PageParts";
import { ServiceIcon } from "@/components/ServiceIcon";
import { pageLd, serviceListLd } from "@/lib/schema";
import { SERVICES, FAQS } from "@/lib/data";

export const metadata: Metadata = withSeoOverride("/services", {
  title: "Plumbing Services in Dubai",
  description: "Emergency plumbing, drain blockage removal, leakage repair, leak detection, tap, shower, toilet and water heater services across Dubai.",
  alternates: { canonical: "/services" },
});

export default function Page() {
  return (
    <Shell>
      <Ld data={faqLd(FAQS.slice(0, 8))} />
      <Ld data={pageLd("CollectionPage", "/services", "Plumbing services in Dubai", "All plumbing services offered by Rapid Plumbers Dubai.")} />
      <Ld data={serviceListLd()} />
      <PageHero title="Plumbing Services in Dubai" sub="From a dripping tap to a burst pipe — fast, tidy and fairly priced." crumbs={[["Services"]]} />
      <section className={`${wrap} max-w-4xl pt-10 text-ink/75`}>
        <p className="text-lg">Rapid Plumbers Dubai offers a full range of residential and commercial plumbing services across the city. Pick the service you need below to see what’s included, when to call us and answers to common questions.</p>
        <p className="mt-4">Every job is carried out by a background-checked plumber, priced clearly before work begins, and tested before we leave. For urgent problems, our emergency plumbers are available 8 AM to 8 PM, seven days a week.</p>
      </section>
      <section className={`${wrap} grid gap-5 pb-12 pt-8 sm:grid-cols-2 lg:grid-cols-3`}>
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="relative mb-4 overflow-hidden rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt={s.imageAlt} width={301} height={250} loading="lazy" className="aspect-[301/250] w-full object-cover" />
              <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow"><ServiceIcon name={s.icon} className="text-brand" size={22} /></span>
            </div>
            <h2 className="text-lg font-bold text-ink">{s.name}</h2>
            <p className="mt-2 text-sm text-ink/65">{s.short}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-accent-dark">Learn more →</span>
          </Link>
        ))}
      </section>
      <HowSteps />
      <WhyUs />
      <section className={`${wrap} max-w-3xl py-10`}>
        <h2 className="mb-5 text-2xl font-bold text-ink">Plumbing questions, answered</h2>
        <Faq items={FAQS.slice(0, 8)} />
      </section>
      <BookBand />
    </Shell>
  );
}
