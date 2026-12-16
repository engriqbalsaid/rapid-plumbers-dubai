import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import { Phone, Mail, MapPin, Clock, Building2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, Faq, HowSteps, Ld, wrap } from "@/components/PageParts";
import { pageLd } from "@/lib/schema";
import { ContactForm } from "@/components/ContactForm";
import { FAQS } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = withSeoOverride("/contact", {
  title: "Contact Us",
  description: "Call or WhatsApp Rapid Plumbers Dubai for plumbing help anywhere in Dubai, 8 AM to 8 PM every day.",
  alternates: { canonical: "/contact" },
});

export default function Page() {
  const rows = [
    [Phone, "Call", SITE.phone, SITE.phoneHref],
    [WhatsAppIcon, "WhatsApp", "Chat with us", SITE.whatsapp],
    [Mail, "Email", SITE.email, `mailto:${SITE.email}`],
    [MapPin, "Office", SITE.address, undefined],
    [Clock, "Hours", SITE.hours, undefined],
    [Building2, "Operated by", SITE.operator, SITE.operatorUrl],
  ] as const;
  return (
    <Shell>
      <Ld data={pageLd("ContactPage", "/contact", "Contact Rapid Plumbers Dubai", "Call or WhatsApp Rapid Plumbers Dubai for plumbing help anywhere in Dubai, 8 AM to 8 PM every day.")} />
      <PageHero title="Contact Us" sub="Tell us what’s wrong — we’ll get a plumber to you." crumbs={[["Contact"]]} />
      <section className={`${wrap} grid items-start gap-10 py-12 lg:grid-cols-2`}>
        <div>
          <h2 className="text-2xl font-bold text-ink">Get in touch</h2>
          <p className="mt-2 text-ink/70">Call or message us between 8 AM and 8 PM, any day of the week. For emergencies, calling is fastest.</p>
          <div className="mt-6 grid gap-4">
            {rows.map(([Icon, l, v, h]) => {
              const inner = (<><Icon className="text-accent" /><div><p className="text-xs text-ink/50">{l}</p><p className="font-semibold text-ink">{v}</p></div></>);
              const cls = "flex items-center gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm";
              return h ? <a key={l} href={h} className={`${cls} hover:shadow-md`}>{inner}</a> : <div key={l} className={cls}>{inner}</div>;
            })}
          </div>
          <h3 className="mt-8 font-bold text-ink">What to tell us</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/70">
            <li>Your area and building or villa type</li>
            <li>What’s wrong, and when it started</li>
            <li>A photo of the problem, if you can</li>
            <li>When you’d like us to arrive</li>
          </ul>
        </div>
        <ContactForm />
      </section>
      <HowSteps />
      <section className={`${wrap} max-w-3xl py-10`}>
        <h2 className="mb-5 text-2xl font-bold text-ink">Before you contact us</h2>
        <Faq items={FAQS.slice(0, 5)} />
      </section>
      <BookBand heading="Prefer to speak to someone?" />
    </Shell>
  );
}
