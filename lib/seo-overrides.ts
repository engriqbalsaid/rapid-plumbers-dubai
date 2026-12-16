import type { Metadata } from "next";
import overrides from "./seo-overrides.json";

// Approved SEO title / meta description changes from the Top Tier SEO dashboard.
// seo-overrides.json is keyed by the page's public path ("/", "/services/leak-detection", "/areas/jvc").
// The dashboard edits that file only through pull requests; `npm run seo:check` validates it.
// An approved title is used exactly as written (the " | Rapid Plumbers Dubai" template is not added), so the
// length the dashboard counts is the length Google sees.

export interface SeoOverride {
  title?: string;
  description?: string;
  // Change request id in the SEO dashboard, for the audit trail.
  ref?: string;
}

const table = overrides as Record<string, SeoOverride>;

/** The decoded path without a trailing slash or query, as used for the keys. */
export function overrideKey(path: string): string {
  let p = path.replace(/[?#].*$/, "");
  try {
    p = decodeURI(p);
  } catch {
    // keep as is
  }
  return p.length > 1 ? p.replace(/\/+$/, "") : p || "/";
}

export function seoOverride(path: string): SeoOverride | undefined {
  return table[overrideKey(path)];
}

/** The page's metadata with an approved title and description applied (also to Open Graph and Twitter). */
export function withSeoOverride(path: string, meta: Metadata): Metadata {
  const o = seoOverride(path);
  if (!o || (!o.title && !o.description)) return meta;
  const text = { ...(o.title && { title: o.title }), ...(o.description && { description: o.description }) };
  return {
    ...meta,
    ...(o.title && { title: { absolute: o.title } }),
    ...(o.description && { description: o.description }),
    ...(meta.openGraph && { openGraph: { ...meta.openGraph, ...text } }),
    ...(meta.twitter && { twitter: { ...meta.twitter, ...text } }),
  };
}
