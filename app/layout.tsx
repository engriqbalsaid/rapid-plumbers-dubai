import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Caveat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";
import { LeadClickTracker } from "@/components/LeadClickTracker";

// Business details for every page (services, areas, about, contact, legal).
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  areaServed: "Dubai",
  parentOrganization: { "@type": "Organization", name: SITE.operator, url: SITE.operatorUrl },
  openingHours: "Mo-Su 00:00-23:59",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
};

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Rapid Plumbers Dubai | 24/7 Emergency Plumbing Services",
    template: "%s | Rapid Plumbers Dubai",
  },
  description:
    "Fast, licensed plumbers across Dubai: leak detection, drain unblocking, water heaters, bathroom fittings and 24/7 emergency call-outs with upfront pricing.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "Rapid Plumbers Dubai | 24/7 Emergency Plumbing Services",
    description: "Licensed, insured plumbers in Dubai — on time, every time.",
    locale: "en_AE",
    images: [{ url: IMG.hero.src, alt: IMG.hero.alt }],
  },
  twitter: { card: "summary_large_image", images: [IMG.hero.src] },
};

export const viewport: Viewport = { themeColor: "#0b4d43" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${caveat.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        {children}
        <LeadClickTracker />
        {/* Set up gtag first so lead events from early taps are queued, not dropped. */}
        <Script id="gtag-init" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${SITE.gaId}');${SITE.adsId ? `
          gtag('config', '${SITE.adsId}');` : ""}
        `}</Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
