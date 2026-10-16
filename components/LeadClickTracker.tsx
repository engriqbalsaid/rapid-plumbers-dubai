"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Sends GA4 events when visitors tap a phone or WhatsApp link anywhere on the
// site, so calls and WhatsApp chats can be marked as key events in GA4.
export function LeadClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const name = href.startsWith("tel:") ? "phone_click" : href.includes("wa.me/") ? "whatsapp_click" : null;
      if (!name) return;
      window.gtag?.("event", name, {
        link_url: href,
        page_path: window.location.pathname,
        button_location: link?.getAttribute("data-track") ?? "link",
      });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
