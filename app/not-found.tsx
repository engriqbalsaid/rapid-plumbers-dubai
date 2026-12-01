import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Shell } from "@/components/Shell";
import { wrap } from "@/components/PageParts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Shell>
      <section className={`${wrap} flex flex-col items-center gap-5 py-20 text-center`}>
        <p className="text-6xl font-extrabold text-brand" aria-hidden="true">404</p>
        <h1 className="text-3xl font-bold text-ink">This page could not be found</h1>
        <p className="max-w-xl text-ink/75">
          The page may have moved or the address may be wrong. Try one of these, or call us and we will help directly.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-12 items-center rounded-full bg-brand px-6 font-semibold text-white hover:bg-brand-dark">
            Go to the homepage
          </Link>
          <Link href="/services" className="inline-flex h-12 items-center rounded-full border border-black/10 bg-white px-6 font-semibold text-ink hover:border-brand">
            Browse our services
          </Link>
        </div>
        <a href={SITE.phoneHref} className="inline-flex items-center gap-2 font-semibold text-brand">
          <Phone size={18} aria-hidden="true" /> {SITE.phone}
        </a>
      </section>
    </Shell>
  );
}
