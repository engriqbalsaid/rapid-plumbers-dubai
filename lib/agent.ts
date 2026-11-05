// Read-only business facts for AI agents. Shared by the MCP server, the WebMCP tools and the Markdown pages.
import { SITE } from "./site";
import { SERVICES, AREAS, FAQS } from "./data";
import { SERVICE_EXTRA, AREA_EXTRA } from "./content";

const abs = (path: string) => `${SITE.url}${path}`;

export function contactInfo() {
  return {
    business: SITE.name,
    operatedBy: SITE.operator,
    phone: SITE.phone,
    phoneLink: SITE.phoneHref,
    whatsappLink: SITE.whatsapp,
    email: SITE.email,
    hours: SITE.hours,
    coverage: "Dubai, UAE",
    bookingPage: abs("/contact"),
  };
}

export function listServices() {
  return SERVICES.map((s) => ({ slug: s.slug, name: s.name, summary: s.short, url: abs(`/services/${s.slug}`) }));
}

export function getService(slug: string) {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return null;
  const x = SERVICE_EXTRA[s.slug];
  return {
    slug: s.slug,
    name: s.name,
    summary: s.short,
    description: s.intro,
    included: s.includes,
    whenToCallUs: s.signs,
    tips: x?.tips ?? [],
    pricing: x?.pricing ?? "Labour and spare parts are explained before work starts. Parts are charged at market rates.",
    faqs: s.faqs.map(([question, answer]) => ({ question, answer })),
    url: abs(`/services/${s.slug}`),
    book: abs("/contact"),
  };
}

export function listAreas() {
  return AREAS.map((a) => ({ slug: a.slug, name: a.name, url: abs(`/areas/${a.slug}`) }));
}

export function getArea(slug: string) {
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) return null;
  const x = AREA_EXTRA[a.slug];
  return {
    slug: a.slug,
    name: a.name,
    about: x?.blurb ?? "",
    propertyTypes: x?.homes ?? "",
    commonJobs: x?.issues ?? [],
    url: abs(`/areas/${a.slug}`),
    book: abs("/contact"),
  };
}

export function listFaqs(limit = 20) {
  return FAQS.slice(0, Math.max(1, Math.min(limit, FAQS.length))).map(([question, answer]) => ({ question, answer }));
}
