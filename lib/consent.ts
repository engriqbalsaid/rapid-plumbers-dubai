// Cookie consent for the Google tags (Analytics and Ads).
//
// Notice-style banner: the tags keep working by default. A visitor who clicks
// "Decline" has ad and analytics storage switched off, and the choice is kept
// in localStorage so it also applies from the start of every later page (the
// layout reads the same key before the tags load).

export const CONSENT_STORAGE_KEY = "rp_cookie_consent";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

const settings = (state: "granted" | "denied") => ({
  ad_storage: state,
  analytics_storage: state,
  ad_user_data: state,
  ad_personalization: state,
});

export function storedChoice(): "accepted" | "declined" | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

export function recordChoice(choice: "accepted" | "declined") {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  (window as GtagWindow).gtag?.("consent", "update", settings(choice === "accepted" ? "granted" : "denied"));
}
