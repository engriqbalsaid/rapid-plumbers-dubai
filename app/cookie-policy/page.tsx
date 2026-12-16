import type { Metadata } from "next";
import { withSeoOverride } from "@/lib/seo-overrides";
import { LegalPage } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = withSeoOverride("/cookie-policy", {
  title: "Cookie Policy",
  description: "How the Rapid Plumbers Dubai website uses cookies and similar technologies, and how you can control them.",
  alternates: { canonical: "/cookie-policy" },
});

export default function Page() {
  return (
    <LegalPage
      title="Cookie Policy"
      crumb="Cookie Policy"
      updated="2 December 2026"
      intro={`This Cookie Policy explains how the ${SITE.name} website, operated by ${SITE.operator}, uses cookies and similar technologies, and how you can control them.`}
      sections={[
        { h: "What are cookies?", p: ["Cookies are small text files placed on your device when you visit a website. They help the site work properly, remember your preferences and understand how the site is used."] },
        { h: "How we use cookies", p: ["We aim to keep cookie use to a minimum. Cookies used or that may be used on this website:"], ul: ["Strictly necessary cookies: needed for the website to load and function, for example to keep pages working and secure. These do not need your consent.", "Analytics cookies: we use Google Analytics 4 (provided by Google) to collect information about how visitors use the site, such as pages viewed, device type and approximate location. It sets cookies such as _ga and _ga_* so we can understand and improve the website. The data is aggregated and we do not use it to identify you personally.", "Functionality cookies: remember simple choices you make, such as your preferences.", "Advertising measurement cookies: we use Google Ads conversion tracking to see which of our ads lead to calls, WhatsApp messages and enquiries. Google may set cookies for this."] },
        { h: "Third-party cookies", p: ["When you first visit, a banner lets you accept or decline analytics and advertising cookies. Your choice is stored on your device, and if you decline, Google Analytics and Google Ads stop using cookies for analytics and advertising. Some features may also set cookies from other providers, such as embedded maps. Links such as the WhatsApp button take you to WhatsApp, which has its own cookie and privacy policies."] },
        { h: "Managing cookies", p: ["You can control or delete cookies through your browser settings. Most browsers let you block all or some cookies, or delete existing ones. If you block strictly necessary cookies, parts of the website may not work as expected. Check your browser’s help pages for instructions:"], ul: ["Google Chrome", "Safari", "Mozilla Firefox", "Microsoft Edge"] },
        { h: "Changes to this policy", p: ["We may update this policy when we change the cookies we use. The “Last updated” date shows the latest version."] },
        { h: "Contact us", p: [`Questions about cookies? Contact us at ${SITE.email} or ${SITE.phone}. See also our Privacy Policy for how we handle personal information.`] },
      ]}
    />
  );
}
