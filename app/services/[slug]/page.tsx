import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Lightbulb } from "lucide-react";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, Faq, HowSteps, WhyUs, faqLd, Ld, wrap } from "@/components/PageParts";
import { SERVICES } from "@/lib/data";
import { IMG, SERVICE_IMG } from "@/lib/images";
import { Gallery } from "@/components/Photo";
import { ContactForm } from "@/components/ContactForm";
import { AreaPills } from "@/components/AreaPills";
import { SERVICE_EXTRA, RELATED } from "@/lib/content";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  const title = s.metaTitle ?? `${s.name} in Dubai`;
  // The layout appends " | Rapid Plumbers Dubai"; skip it when the result would be cut off in search results.
  const fullTitle = `${title} | ${SITE.name}`.length > 60 ? { absolute: title } : title;
  const description = s.seoDescription ?? `${s.short} Licensed plumbers across Dubai, upfront pricing, open 8 AM to 8 PM every day.`;
  return withSeoOverride(`/services/${s.slug}`, {
    title: fullTitle,
    description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title, description, url: `/services/${s.slug}`, images: [{ url: s.image, alt: s.imageAlt }] },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const x = SERVICE_EXTRA[s.slug];
  const faqs: [string, string][] = [
    ...s.faqs,
    [`How do I book ${s.name.toLowerCase()} in Dubai?`, "Call or WhatsApp us, describe the problem and choose a time. We confirm the arrival window and how pricing works before sending a plumber."],
    ["Do you charge for spare parts?", "Spare parts are charged separately at market rates. We tell you the cost before fitting them."],
    ["Which areas do you cover?", "We cover all major Dubai communities, including Dubai Marina, JVC, Downtown, Business Bay, Palm Jumeirah and Emirates Hills."],
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    ...(s.alsoCalled && { alternateName: s.alsoCalled }),
    description: s.intro,
    provider: { "@type": "Plumber", name: SITE.name, url: SITE.url, telephone: SITE.phone, parentOrganization: { "@type": "Organization", name: SITE.operator, url: SITE.operatorUrl } },
    areaServed: { "@type": "City", name: "Dubai" },
    url: `${SITE.url}/services/${s.slug}`,
  };
  return (
    <Shell>
      <Ld data={ld} />
      <Ld data={faqLd(faqs)} />
      <PageHero title={`${s.name} in Dubai`} sub={s.short} crumbs={[["Services", "/services"], [s.name]]} badges={s.badges} />
      <section className={`${wrap} grid items-start gap-12 py-12 lg:grid-cols-[1.4fr_1fr]`}>
        <div>
          <p className="text-lg text-ink/75">{s.intro}</p>
          {x?.details.map((d) => <p key={d} className="mt-4 text-ink/70">{d}</p>)}
          {x?.crosslink && (
            <p className="mt-4 text-ink/70">
              {x.crosslink.before}
              <Link href={`/services/${x.crosslink.slug}`} className="font-medium text-brand hover:underline">{x.crosslink.label}</Link>
              {x.crosslink.after}
            </p>
          )}
          <h2 className="mt-10 text-2xl font-bold text-ink">What’s included</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {s.includes.map((i) => (<li key={i} className="flex items-center gap-2 text-sm font-medium text-ink/80"><CheckCircle2 size={18} className="shrink-0 text-accent" /> {i}</li>))}
          </ul>
          {x?.sections?.map((sec) => (
            <div key={sec.heading}>
              <h2 className="mt-10 text-2xl font-bold text-ink">{sec.heading}</h2>
              {sec.body && <p className="mt-3 text-ink/70">{sec.body}</p>}
              {sec.items && (
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {sec.items.map((i) => (<li key={i} className="flex items-center gap-2 text-sm font-medium text-ink/80"><CheckCircle2 size={18} className="shrink-0 text-accent" /> {i}</li>))}
                </ul>
              )}
            </div>
          ))}
          {x?.table && (
            <>
              <h2 className="mt-10 text-2xl font-bold text-ink">{x.table.heading}</h2>
              {x.table.intro && <p className="mt-3 text-ink/70">{x.table.intro}</p>}
              <div className="mt-4 overflow-x-auto rounded-xl border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-sand text-ink"><tr>{x.table.cols.map((c) => <th key={c} className="px-4 py-3 font-semibold">{c}</th>)}</tr></thead>
                  <tbody className="divide-y divide-black/10 bg-white text-ink/75">
                    {x.table.rows.map(([a, b]) => (<tr key={a}><td className="px-4 py-3">{a}</td><td className="px-4 py-3 font-medium text-ink">{b}</td></tr>))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <h2 className="mt-10 text-2xl font-bold text-ink">When to call us</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/75">{s.signs.map((i) => <li key={i}>{i}</li>)}</ul>
          {x && (
            <div className="mt-10 rounded-xl bg-sand p-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-ink"><Lightbulb size={20} className="text-accent" /> Helpful tips</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink/75">{x.tips.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
          {RELATED[s.slug] && (
            <>
              <h2 className="mt-10 text-2xl font-bold text-ink">Related plumbing services</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {RELATED[s.slug].map((r) => {
                  const rs = SERVICES.find((y) => y.slug === r);
                  return rs ? (
                    <li key={r}>
                      <Link href={`/services/${rs.slug}`} className="block rounded-xl border border-black/10 bg-white p-4 hover:border-brand">
                        <span className="block text-sm font-semibold text-brand">{rs.name} in Dubai</span>
                        <span className="mt-1 block text-xs text-ink/60">{rs.short}</span>
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </>
          )}
          <h2 className="mt-10 text-2xl font-bold text-ink">How pricing works</h2>
          <p className="mt-3 text-ink/70">{x?.pricing ?? "We believe in clear pricing. Your plumber explains the labour involved and any spare parts needed before starting. Parts are charged at market rates, and if you prefer, we can fit parts you’ve already bought. Ask when you book and we’ll walk you through what to expect."}</p>
          <h2 className="mt-10 text-2xl font-bold text-ink">{s.name} in action</h2>
          <div className="mt-4"><Gallery items={SERVICE_IMG[s.slug].extra.map((k) => IMG[k])} suffix=" in Dubai" /></div>
          <h2 className="mb-4 mt-10 text-2xl font-bold text-ink">Frequently asked questions</h2>
          <Faq items={faqs} />
          <h2 className="mt-10 text-2xl font-bold text-ink">Where we work</h2>
          <p className="mt-3 text-ink/75">We provide {s.name.toLowerCase()} across Dubai. Choose your area:</p>
          <div className="mt-4"><AreaPills /></div>
        </div>
        <aside className="space-y-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image} alt={s.imageAlt} width={301} height={250} className="aspect-[301/250] w-full rounded-xl object-cover" />
          <ContactForm service={s.name} heading={`Book ${s.name}`} />
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <h3 className="font-bold text-ink">Other services</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {SERVICES.filter((y) => y.slug !== s.slug).map((y) => (<li key={y.slug}><Link href={`/services/${y.slug}`} className="text-brand hover:underline">{y.name}</Link></li>))}
            </ul>
          </div>
        </aside>
      </section>
      <HowSteps />
      <WhyUs />
      <BookBand heading={`Book ${s.name} today`} />
    </Shell>
  );
}
