import { SITE } from "@/lib/site";

// Written by hand (not robots.ts) because Next's robots helper cannot emit the Content-Signal line.
// Content-Signal states how the content may be used: found in search, used to answer questions in AI
// tools, but not used to train AI models. Change the values here if that policy changes.
export function GET() {
  const body = [
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    `Sitemap: ${SITE.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
