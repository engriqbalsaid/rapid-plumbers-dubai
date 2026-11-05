import { SITE } from "@/lib/site";

export type LeadEvent = keyof typeof SITE.adsConversionLabels;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Records a lead in GA4 and, when a label is set in SITE.adsConversionLabels,
// as a Google Ads conversion. Events are queued in dataLayer if gtag.js has
// not finished loading yet, so a quick tap on Call/WhatsApp is not lost.
export function trackLead(name: LeadEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // gtag.js expects the arguments object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };

  window.gtag("event", name, params);

  const label = SITE.adsConversionLabels[name];
  if (SITE.adsId && label) {
    window.gtag("event", "conversion", { send_to: `${SITE.adsId}/${label}` });
  }
}
