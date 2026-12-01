"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { recordChoice, storedChoice } from "@/lib/consent";

// Shows once, until the visitor accepts or declines. The server snapshot is
// "decided", so nothing is rendered until the page has hydrated.
const listeners = new Set<() => void>();
let decidedThisPageView = false;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

const hasDecided = () => decidedThisPageView || storedChoice() !== null;

export function CookieBanner() {
  const decided = useSyncExternalStore(subscribe, hasDecided, () => true);
  if (decided) return null;

  function choose(choice: "accepted" | "declined") {
    decidedThisPageView = true;
    recordChoice(choice);
    listeners.forEach((listener) => listener());
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookies on this website"
      // Sits above the mobile Call / WhatsApp bar.
      className="fixed inset-x-3 bottom-[76px] z-[60] max-w-md rounded-xl border border-black/10 bg-white p-4 text-sm text-ink shadow-xl md:inset-x-auto md:bottom-5 md:left-5"
    >
      <p className="font-bold text-brand">Cookies on this website</p>
      <p className="mt-1 leading-relaxed text-ink/80">
        We use cookies to understand how visitors use this website and to measure our advertising. You can accept or
        decline them.{" "}
        <Link href="/cookie-policy" className="font-semibold text-brand underline underline-offset-2">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="h-10 rounded-md bg-brand px-5 font-semibold text-white hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="h-10 rounded-md border border-black/20 bg-white px-5 font-semibold text-ink hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
