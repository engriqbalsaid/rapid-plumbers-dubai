import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Caveat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";
import { CookieBanner } from "@/components/CookieBanner";
import { LeadClickTracker } from "@/components/LeadClickTracker";
import { WebMcp } from "@/components/WebMcp";
import { siteGraph } from "@/lib/schema";
import { contactInfo, listAreas, listServices } from "@/lib/agent";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Emergency Plumber in Dubai | Rapid Plumbers Dubai",
    template: "%s | Rapid Plumbers Dubai",
  },
  description:
    "Plumbers in Dubai, open 8 AM to 8 PM every day: emergency call-outs, leak repair, drain unblocking and water heaters, with upfront pricing. Call +971 52 827 7836.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "Emergency Plumber in Dubai | Rapid Plumbers Dubai",
    description: "Plumbers across Dubai for emergencies, leaks, blocked drains and water heaters, open 8 AM to 8 PM every day.",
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph()) }} />
        {children}
        <LeadClickTracker />
        <CookieBanner />
        <WebMcp services={listServices()} areas={listAreas()} contact={contactInfo()} />
        {/* Set up gtag first so lead events from early taps are queued, not dropped. */}
        <Script id="gtag-init" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          // Consent Mode: granted unless the visitor declined in the cookie banner.
          var consent = 'granted';
          try { if (localStorage.getItem('rp_cookie_consent') === 'declined') consent = 'denied'; } catch (e) {}
          gtag('consent', 'default', { ad_storage: consent, analytics_storage: consent, ad_user_data: consent, ad_personalization: consent });
          gtag('js', new Date());
          gtag('config', '${SITE.gaId}');${SITE.adsId ? `
          gtag('config', '${SITE.adsId}');` : ""}
        `}</Script>
        {/* gtag.js loads on the first tap, scroll or key press, or 8 s after the page has loaded,
            whichever comes first, so it doesn't compete with the page for the main thread on phones.
            The dataLayer exists from the start, so lead events fired earlier are queued and sent when it loads. */}
        <Script id="gtag-load" strategy="afterInteractive">{`
          (function (w, d) {
            var done = false, ev = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
            function load() {
              if (done) return; done = true;
              ev.forEach(function (e) { w.removeEventListener(e, load, { passive: true }); });
              var j = d.createElement('script'); j.async = true;
              j.src = 'https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}';
              d.head.appendChild(j);
            }
            ev.forEach(function (e) { w.addEventListener(e, load, { passive: true }); });
            function later() { setTimeout(load, 8000); }
            if (d.readyState === 'complete') later(); else w.addEventListener('load', later);
          })(window, document);
        `}</Script>
      </body>
    </html>
  );
}
