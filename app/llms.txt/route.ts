import { SITE } from "@/lib/site";
import { SERVICES, AREAS } from "@/lib/data";

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const body = `# ${SITE.name}

> Licensed, background-checked plumbers across Dubai, open 8 AM to 8 PM, seven days a week: emergency call-outs, leak detection and repair, drain unblocking, water heaters, pumps and bathroom fittings. Pricing is explained before work starts. Operated by ${SITE.operator}.

Contact: ${SITE.phone} (calls and WhatsApp), ${SITE.email}. Coverage: Dubai, UAE. Hours: ${SITE.hours}.

## Services

${SERVICES.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.short}`).join("\n")}

## Areas we serve

${AREAS.map((a) => `- [Plumber in ${a.name}](${u(`/areas/${a.slug}`)})`).join("\n")}

## Key pages

- [Home](${u("/")}): overview of services, how it works and FAQs
- [All services](${u("/services")})
- [Areas we serve](${u("/areas")})
- [About us](${u("/about")})
- [FAQ](${u("/faq")})
- [Contact and booking](${u("/contact")})

## For AI agents

- Markdown: request any page above with the header \`Accept: text/markdown\` to get a Markdown version.
- MCP server: ${u("/mcp")} (Streamable HTTP, read-only tools for services, areas, FAQs and contact details). Server card: ${u("/.well-known/mcp/server-card.json")}
- Sitemap: ${u("/sitemap.xml")}
- Content use: search and AI answers are allowed; training AI models on this content is not (see ${u("/robots.txt")}).

## Optional

- [Privacy Policy](${u("/privacy-policy")})
- [Terms of Service](${u("/terms-of-service")})
- [Cookie Policy](${u("/cookie-policy")})
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
