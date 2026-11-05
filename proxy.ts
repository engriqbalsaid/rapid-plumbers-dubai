import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Pages that have a Markdown version (see lib/markdown.ts).
const MARKDOWN_PATHS = [/^\/$/, /^\/services$/, /^\/services\/[a-z0-9-]+$/, /^\/areas$/, /^\/areas\/[a-z0-9-]+$/, /^\/about$/, /^\/faq$/, /^\/contact$/];

/** True when the client prefers Markdown over HTML: browsers list text/html first, agents ask for text/markdown. */
function prefersMarkdown(accept: string) {
  const md = accept.indexOf("text/markdown");
  if (md === -1) return false;
  const html = accept.indexOf("text/html");
  return html === -1 || md < html;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!MARKDOWN_PATHS.some((re) => re.test(pathname))) return NextResponse.next();

  if (prefersMarkdown(req.headers.get("accept") ?? "")) {
    const url = req.nextUrl.clone();
    url.pathname = `/md${pathname === "/" ? "" : pathname}`;
    const res = NextResponse.rewrite(url);
    res.headers.set("Vary", "Accept");
    return res;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/services", "/services/:slug", "/areas", "/areas/:slug", "/about", "/faq", "/contact"],
};
