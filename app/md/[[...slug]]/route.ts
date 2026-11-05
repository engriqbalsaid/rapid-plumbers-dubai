import { markdownFor } from "@/lib/markdown";

// Reached through proxy.ts when a client sends `Accept: text/markdown` for a normal page URL.
export async function GET(_req: Request, ctx: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await ctx.params;
  const md = markdownFor("/" + slug.join("/"));
  if (md === null) return new Response("Not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  return new Response(md, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      vary: "Accept",
      // Never let a CDN store this: the URL is shared with the HTML page, and a cached copy must not reach browsers.
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex",
    },
  });
}
