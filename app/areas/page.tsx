import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Shell } from "@/components/Shell";
import { PageHero, BookBand, HowSteps, WhyUs, wrap } from "@/components/PageParts";
import { AREAS } from "@/lib/data";

export const metadata: Metadata = withSeoOverride("/areas", {
  title: "Areas We Serve in Dubai",
  description: "Plumbers in Dubai Marina, JVC, Downtown, Business Bay, Palm Jumeirah, Emirates Hills and more.",
  alternates: { canonical: "/areas" },
});

export default function Page() {
  return (
    <Shell>
      <PageHero title="Plumbers Across Dubai" sub="Local plumbers close to your community, ready from 8 AM to 8 PM, seven days a week." crumbs={[["Areas"]]} />
      <section className={`${wrap} max-w-4xl pt-10 text-ink/75`}>
        <p className="text-lg">Dubai is a city of high-rise towers, gated villa communities and busy business districts, and each has its own plumbing quirks. Our plumbers know the communities we serve and arrive ready for the job.</p>
        <p className="mt-4">Choose your area below to see the services and common jobs we handle there, or call us if your community isn’t listed — we cover most of Dubai.</p>
      </section>
      <section className={`${wrap} grid gap-4 pb-12 pt-8 sm:grid-cols-2 lg:grid-cols-3`}>
        {AREAS.map((a) => (
          <Link key={a.slug} href={`/areas/${a.slug}`} className="flex items-center gap-3 rounded-xl border border-black/5 bg-white p-5 shadow-sm hover:shadow-md">
            <MapPin className="text-accent" /> <span className="font-semibold text-ink">Plumber in {a.name}</span>
          </Link>
        ))}
      </section>
      <HowSteps />
      <WhyUs />
      <BookBand />
    </Shell>
  );
}
