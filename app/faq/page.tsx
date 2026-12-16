import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, Faq, faqLd, Ld, wrap } from "@/components/PageParts";
import { FAQS } from "@/lib/data";

export const metadata: Metadata = withSeoOverride("/faq", {
  title: "Plumbing FAQs",
  description: "Answers about pricing, booking, emergency plumbing and coverage areas from Rapid Plumbers Dubai.",
  alternates: { canonical: "/faq" },
});

export default function Page() {
  return (
    <Shell>
      <Ld data={faqLd(FAQS)} />
      <PageHero title="Frequently Asked Questions" sub="Everything you need to know about booking, pricing and our service." crumbs={[["FAQ"]]} />
      <section className={`${wrap} max-w-3xl py-12`}><Faq items={FAQS} /></section>
      <BookBand />
    </Shell>
  );
}
