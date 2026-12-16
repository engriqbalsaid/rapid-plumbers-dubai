import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import { CheckCircle2 } from "lucide-react";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, HowSteps, WhyUs, Ld, wrap } from "@/components/PageParts";
import { pageLd } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { Photo, Gallery } from "@/components/Photo";
import { IMG, type ImgKey } from "@/lib/images";

export const metadata: Metadata = withSeoOverride("/about", {
  title: "About Us",
  description: "Rapid Plumbers Dubai: background-checked plumbers, upfront pricing and on-time service across Dubai.",
  alternates: { canonical: "/about" },
});

const values: [string, string][] = [
  ["Honesty", "We tell you what’s wrong, what it takes to fix and what it will cost — before we start."],
  ["Reliability", "We turn up when we say we will, and we stand behind our work."],
  ["Care", "We protect your home, keep it clean and treat you with respect."],
  ["Skill", "Our plumbers are trained and experienced, so jobs are done right the first time."],
];

export default function Page() {
  const pts = ["Background-checked professionals", "Upfront pricing, no hidden fees", "On-time service, every time", "Spare parts at fair market rates", "Open 8 AM to 8 PM, 7 days a week"];
  return (
    <Shell>
      <Ld data={pageLd("AboutPage", "/about", "About Rapid Plumbers Dubai", "Rapid Plumbers Dubai: background-checked plumbers, upfront pricing and on-time service across Dubai.")} />
      <PageHero title="About Rapid Plumbers Dubai" sub="We make home plumbing simple and stress-free." crumbs={[["About Us"]]} />
      <section className={`${wrap} grid items-center gap-12 py-12 lg:grid-cols-2`}>
        <Photo src={IMG.about.src} alt={IMG.about.alt} className="aspect-[4/4] rounded-2xl shadow-lg" />
        <div>
          <h2 className="text-3xl font-bold text-ink">Plumbing done right, the first time</h2>
          <p className="mt-4 text-ink/70">Rapid Plumbers Dubai is operated by <a href={SITE.operatorUrl} target="_blank" rel="noopener" className="font-semibold text-brand underline">Top Tier Technical Services</a>. We connect Dubai homes and businesses with skilled plumbers who turn up on time, explain the problem clearly and fix it properly.</p>
          <p className="mt-4 text-ink/70">Plumbing problems are stressful — water in the wrong place, no hot water, a toilet that won’t flush. We built Rapid Plumbers Dubai to make getting help easy: one message or call, a clear arrival time, a fair price and a tidy finish.</p>
          <ul className="mt-6 space-y-3">{pts.map((p) => (<li key={p} className="flex items-center gap-3 text-sm font-medium text-ink/80"><CheckCircle2 size={18} className="text-accent" /> {p}</li>))}</ul>
        </div>
      </section>
      <section className="bg-[#fbf9f4] py-10">
        <div className={wrap}>
          <h2 className="text-2xl font-bold text-ink">Our story</h2>
          <div className="mt-4 max-w-3xl space-y-4 text-ink/70">
            <p>Living in Dubai means busy schedules, shared buildings and a wide mix of property types, from tower apartments to large villas. Finding a plumber who is available, trustworthy and transparent about cost shouldn’t be hard — but too often it is.</p>
            <p>We started with a simple goal: send reliable, well-trained plumbers who treat every home properly, and be clear about pricing from the first call. Today we serve communities across Dubai for everything from small repairs to emergency call-outs.</p>
          </div>
        </div>
      </section>
      <section className={`${wrap} py-10`}>
        <h2 className="text-2xl font-bold text-ink">What we stand for</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d]) => (<div key={t} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm"><h3 className="font-bold text-brand">{t}</h3><p className="mt-2 text-sm text-ink/65">{d}</p></div>))}
        </div>
      </section>
      <section className={`${wrap} pb-6`}>
        <h2 className="text-2xl font-bold text-ink">Our work in Dubai homes</h2>
        <p className="mt-2 max-w-2xl text-ink/70">A few of the jobs our plumbers handle every day, from taps and toilets to water heaters and drains.</p>
        <div className="mt-6"><Gallery cols="sm:grid-cols-4" items={(["kitchenTap", "toiletCistern", "waterHeater", "drainMachine"] as ImgKey[]).map((k) => IMG[k])} suffix=" in Dubai" /></div>
      </section>
      <HowSteps />
      <WhyUs />
      <BookBand />
    </Shell>
  );
}
