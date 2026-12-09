import { SITE } from "./site";
import { SERVICES, AREAS } from "./data";

const ID = {
  business: `${SITE.url}/#business`,
  operator: `${SITE.url}/#operator`,
  website: `${SITE.url}/#website`,
};

const abs = (path: string) => `${SITE.url}${path}`;
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Site-wide structured data: the business, its operator and the website, linked by @id. */
export function siteGraph() {
  const sameAs = SITE.sameAs.length ? { sameAs: SITE.sameAs } : {};
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ID.operator,
        name: SITE.operator,
        legalName: `${SITE.operator} LLC`,
        url: SITE.operatorUrl,
        telephone: SITE.operatorPhone,
        email: SITE.operatorEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.operatorAddress.street,
          addressLocality: SITE.operatorAddress.locality,
          addressRegion: SITE.operatorAddress.region,
          addressCountry: SITE.operatorAddress.country,
        },
        sameAs: [SITE.operatorUrl, ...SITE.operatorSameAs],
      },
      {
        "@type": ["LocalBusiness", "Plumber"],
        "@id": ID.business,
        name: SITE.name,
        description:
          "Licensed, background-checked plumbers across Dubai for emergency call-outs, leak detection and repair, drain unblocking, water heaters and bathroom fittings, open 8 AM to 8 PM, seven days a week.",
        url: SITE.url,
        logo: { "@type": "ImageObject", url: abs("/logo.svg") },
        image: abs(SERVICES[0].image),
        telephone: SITE.phone,
        email: SITE.email,
        address: { "@type": "PostalAddress", streetAddress: "Al Khabeesi", addressLocality: "Dubai", addressCountry: "AE" },
        areaServed: [
          { "@type": "City", name: "Dubai" },
          ...AREAS.map((a) => ({ "@type": "Place", name: `${a.name}, Dubai`, url: abs(`/areas/${a.slug}`) })),
        ],
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "08:00", closes: "20:00" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: SITE.phone,
            email: SITE.email,
            areaServed: "AE",
            availableLanguage: ["English"],
            hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "08:00", closes: "20:00" },
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Plumbing services in Dubai",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.short, url: abs(`/services/${s.slug}`) },
          })),
        },
        parentOrganization: { "@id": ID.operator },
        ...sameAs,
      },
      {
        "@type": "WebSite",
        "@id": ID.website,
        url: SITE.url,
        name: SITE.name,
        inLanguage: "en",
        publisher: { "@id": ID.business },
      },
    ],
  };
}

/** Breadcrumb trail for inner pages. The last crumb is the current page, so it carries no link. */
export function breadcrumbLd(crumbs: [string, string?][]) {
  const items: { name: string; item?: string }[] = [{ name: "Home", item: abs("/") }];
  for (const [name, href] of crumbs) items.push({ name, ...(href ? { item: abs(href) } : {}) });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.item ? { item: c.item } : {}) })),
  };
}

/** A list of the services, for the home and services pages. */
export function serviceListLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Plumbing services in Dubai",
    itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(`/services/${s.slug}`) })),
  };
}

/** Describes what a whole page is (about page, contact page, ...). */
export function pageLd(type: "AboutPage" | "ContactPage" | "CollectionPage", path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    isPartOf: { "@id": ID.website },
    about: { "@id": ID.business },
  };
}
