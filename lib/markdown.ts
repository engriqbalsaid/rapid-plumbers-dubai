// Markdown versions of the public pages, served when an agent asks for `Accept: text/markdown`.
import { SITE } from "./site";
import { SERVICES, AREAS, FAQS } from "./data";
import { STEPS, WHY, SERVICE_EXTRA, AREA_EXTRA } from "./content";

const abs = (p: string) => `${SITE.url}${p}`;
const link = (label: string, path: string) => `[${label}](${abs(path)})`;
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

const contactBlock = () =>
  [
    "## Contact",
    list([
      `Phone / WhatsApp: ${SITE.phone}`,
      `WhatsApp chat: ${SITE.whatsapp}`,
      `Email: ${SITE.email}`,
      `Hours: ${SITE.hours}`,
      `Operated by ${SITE.operator} (${SITE.operatorUrl})`,
    ]),
  ].join("\n\n");

const faqBlock = (items: [string, string][], heading = "## Frequently asked questions") =>
  [heading, ...items.map(([q, a]) => `### ${q}\n\n${a}`)].join("\n\n");

const serviceLinks = () => list(SERVICES.map((s) => `${link(s.name, `/services/${s.slug}`)}: ${s.short}`));
const areaLinks = () => list(AREAS.map((a) => link(`Plumber in ${a.name}`, `/areas/${a.slug}`)));

function home() {
  return [
    `# ${SITE.name}: plumbers in Dubai`,
    "Licensed, background-checked plumbers across Dubai for emergency call-outs, leak detection and repair, drain unblocking, water heaters and bathroom fittings. Pricing is explained before work starts.",
    "## Services",
    serviceLinks(),
    "## How it works",
    STEPS.map(([t, d], i) => `${i + 1}. **${t}**: ${d}`).join("\n"),
    "## Why choose us",
    list(WHY.map(([t, d]) => `**${t}**: ${d}`)),
    "## Areas we serve",
    areaLinks(),
    faqBlock(FAQS.slice(0, 8)),
    contactBlock(),
  ].join("\n\n");
}

function services() {
  return [`# Plumbing services in Dubai`, `${SITE.name} offers these services across Dubai.`, serviceLinks(), contactBlock()].join("\n\n");
}

function service(slug: string) {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return null;
  const x = SERVICE_EXTRA[s.slug];
  const parts = [
    `# ${s.name} in Dubai`,
    s.short,
    s.intro,
    ...(x?.details ?? []),
    "## What's included",
    list(s.includes),
    "## When to call us",
    list(s.signs),
  ];
  if (x?.tips?.length) parts.push("## Helpful tips", list(x.tips));
  for (const sec of x?.sections ?? []) parts.push(`## ${sec.heading}`, ...(sec.body ? [sec.body] : []), ...(sec.items ? [list(sec.items)] : []));
  if (x?.table) {
    const t = x.table;
    parts.push(`## ${t.heading}`, ...(t.intro ? [t.intro] : []), `| ${t.cols[0]} | ${t.cols[1]} |\n| --- | --- |\n${t.rows.map(([a, b]) => `| ${a} | ${b} |`).join("\n")}`, ...(t.note ? [t.note] : []));
  }
  parts.push("## How pricing works", x?.pricing ?? "Your plumber explains the labour and any spare parts before starting. Parts are charged at market rates.");
  parts.push(faqBlock(s.faqs), `## Where we work`, `We provide this service across Dubai: ${AREAS.map((a) => a.name).join(", ")}.`, contactBlock());
  return parts.join("\n\n");
}

function areas() {
  return [`# Plumbers across Dubai`, "Choose your community:", areaLinks(), contactBlock()].join("\n\n");
}

function area(slug: string) {
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) return null;
  const x = AREA_EXTRA[a.slug];
  return [
    `# Plumber in ${a.name}, Dubai`,
    x?.blurb ?? `${SITE.name} serves ${a.name}, Dubai.`,
    x ? `We regularly work in ${x.homes}.` : "",
    ...(x?.issues?.length ? ["## Common plumbing jobs", list(x.issues)] : []),
    "## Services available",
    serviceLinks(),
    contactBlock(),
  ]
    .filter(Boolean)
    .join("\n\n");
}

function about() {
  return [
    `# About ${SITE.name}`,
    `${SITE.name} is operated by ${SITE.operator}. We connect Dubai homes and businesses with skilled plumbers who turn up on time, explain the problem clearly and fix it properly.`,
    "## Why choose us",
    list(WHY.map(([t, d]) => `**${t}**: ${d}`)),
    contactBlock(),
  ].join("\n\n");
}

const faq = () => [`# Frequently asked questions`, ...FAQS.map(([q, a]) => `### ${q}\n\n${a}`), contactBlock()].join("\n\n");

function contact() {
  return [`# Contact ${SITE.name}`, "Call or message us between 8 AM and 8 PM, any day of the week. For emergencies, calling is fastest. To request a plumber online, use the form at " + abs("/contact") + ".", contactBlock()].join("\n\n");
}

/** Markdown for a public path ("/", "/services/leakage-repair", ...), or null when there is none. */
export function markdownFor(path: string): string | null {
  const parts = path.split("/").filter(Boolean);
  let body: string | null = null;
  if (parts.length === 0) body = home();
  else if (parts[0] === "services") body = parts.length === 1 ? services() : parts.length === 2 ? service(parts[1]) : null;
  else if (parts[0] === "areas") body = parts.length === 1 ? areas() : parts.length === 2 ? area(parts[1]) : null;
  else if (parts.length === 1 && parts[0] === "about") body = about();
  else if (parts.length === 1 && parts[0] === "faq") body = faq();
  else if (parts.length === 1 && parts[0] === "contact") body = contact();
  if (!body) return null;
  return `${body}\n\n---\nSource: ${abs(path === "/" ? "" : path)}\n`;
}
