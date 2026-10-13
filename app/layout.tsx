import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Caveat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";
import { LeadClickTracker } from "@/components/LeadClickTracker";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Rapid Plumbers Dubai | 24/7 Emergency Plumbing Services",
    template: "%s | Rapid Plumbers Dubai",
  },
  description:
    "Fast, licensed and insured plumbers across Dubai. Leak detection, drain unblocking, water heaters, bathroom fittings and 24/7 emergency call-outs. Upfront pricing, no hidden fees.",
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
        {children}
        <LeadClickTracker />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${SITE.gaId}');
        `}</Script>
      </body>
    </html>
  );
}
