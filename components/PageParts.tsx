import Link from "next/link";
import { Phone, BadgeCheck } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { STEPS, WHY } from "@/lib/content";
import { SITE } from "@/lib/site";
import { breadcrumbLd } from "@/lib/schema";

export const wrap = "mx-auto max-w-7xl px-5";

export function PageHero({ title, sub, crumbs, badges }: { title: string; sub?: string; crumbs: [string, string?][]; badges?: string[] }) {
  return (
    <section className="bg-brand-deep text-white">
      <Ld data={breadcrumbLd(crumbs)} />
      <div className={`${wrap} py-12 lg:py-12`}>
        <nav aria-label="Breadcrumb" className="text-xs text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map(([l, h]) => (
            <span key={l}> / {h ? <Link href={h} className="hover:text-white">{l}</Link> : <span className="text-white">{l}</span>}</span>
          ))}
        </nav>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-white/75">{sub}</p>}
        {badges && (
          <>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/90">
              {badges.map((b) => (<li key={b} className="flex items-center gap-2"><BadgeCheck size={18} className="shrink-0 text-accent" /> {b}</li>))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-white/90"><Phone size={16} /> Call {SITE.phone}</a>
              <a href={SITE.whatsapp} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"><WhatsAppIcon size={16} /> WhatsApp Us</a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export function BookBand({ heading = "Need a plumber in Dubai?" }: { heading?: string }) {
  return (
    <section className={`${wrap} py-10`}>
      <div className="flex flex-col items-center justify-between gap-5 rounded-2xl bg-sand px-8 py-10 md:flex-row">
        <div>
          <h2 className="text-2xl font-bold text-ink">{heading}</h2>
          <p className="mt-1 text-ink/70">Licensed plumbers, upfront pricing, open 8 AM to 8 PM every day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={SITE.whatsapp} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"><WhatsAppIcon size={16} /> WhatsApp Us</a>
          <a href={SITE.phoneHref} className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-brand"><Phone size={16} /> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
      {items.map(([q, a]) => (
        <details key={q} className="group p-5">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">{q}</summary>
          <p className="mt-2 text-sm text-ink/70">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function Ld({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function HowSteps({ heading = "How it works" }: { heading?: string }) {
  return (
    <section className={`${wrap} py-10`}>
      <h2 className="text-2xl font-bold text-ink">{heading}</h2>
      <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
            <h3 className="mt-3 font-semibold text-ink">{t}</h3>
            <p className="mt-1 text-sm text-ink/65">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WhyUs({ heading = "Why choose Rapid Plumbers Dubai" }: { heading?: string }) {
  return (
    <section className="bg-[#fbf9f4] py-10">
      <div className={wrap}>
        <h2 className="text-2xl font-bold text-ink">{heading}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([t, d]) => (
            <div key={t} className="flex gap-3">
              <BadgeCheck className="mt-0.5 shrink-0 text-accent" size={22} />
              <div><h3 className="font-semibold text-ink">{t}</h3><p className="mt-1 text-sm text-ink/65">{d}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
