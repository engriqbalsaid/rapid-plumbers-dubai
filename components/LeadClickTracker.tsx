"use client";

import { useEffect } from "react";
import { trackLead } from "@/lib/track";

// Sends lead events when visitors tap a phone or WhatsApp link anywhere on the
// site, so calls and WhatsApp chats count in GA4 and Google Ads.
export function LeadClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const name = href.startsWith("tel:") ? "phone_click" : /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//.test(href) ? "whatsapp_click" : null;
      if (!name) return;
      trackLead(name, {
        link_url: href,
        page_path: window.location.pathname,
        button_location: link?.getAttribute("data-track") ?? "link",
      });
    }
    // Capture phase, so the event is sent even if a handler stops propagation.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
