// Validates lib/seo-overrides.json (written by the SEO dashboard through pull requests): `npm run seo:check`.
// Exit code 1 with a list of problems if anything is wrong, so a bad file never reaches the live site.
import { readFileSync } from "node:fs";

const FILE = new URL("../lib/seo-overrides.json", import.meta.url);
const TITLE = [10, 70], DESCRIPTION = [50, 170];
const KEYS = new Set(["title", "description", "ref"]);
// Plain text only: no HTML or markup, and no unfilled [placeholders] or "..." left from a draft.
const FORBIDDEN = /[<>{}[\]]|\.\.\.|…/;

const problems = [];
let table;
try {
  table = JSON.parse(readFileSync(FILE, "utf8"));
} catch (e) {
  console.error(`lib/seo-overrides.json is not valid JSON: ${e.message}`);
  process.exit(1);
}
if (!table || typeof table !== "object" || Array.isArray(table)) problems.push("The file must be one JSON object keyed by page path.");
else {
  for (const [path, o] of Object.entries(table)) {
    if (!/^\/([a-z0-9-]+(\/[a-z0-9-]+)*)?$/.test(path)) problems.push(`${path}: the key must be a page path such as /services/leak-detection (lower case, no trailing slash).`);
    if (!o || typeof o !== "object" || Array.isArray(o)) { problems.push(`${path}: must be an object.`); continue; }
    for (const k of Object.keys(o)) if (!KEYS.has(k)) problems.push(`${path}: unknown field "${k}" (allowed: ${[...KEYS].join(", ")}).`);
    if (!o.title && !o.description) problems.push(`${path}: needs a title or a description.`);
    for (const [field, [min, max]] of [["title", TITLE], ["description", DESCRIPTION]]) {
      if (o[field] === undefined) continue;
      const v = typeof o[field] === "string" ? o[field].trim() : "";
      if (v.length < min || v.length > max) problems.push(`${path}: ${field} must be ${min}-${max} characters (now ${v.length}).`);
      if (FORBIDDEN.test(v)) problems.push(`${path}: ${field} contains markup, a [placeholder] or "...".`);
      if (v !== o[field]) problems.push(`${path}: ${field} has spaces at the start or end.`);
    }
    if (o.ref !== undefined && !/^[0-9a-f-]{36}$/.test(o.ref)) problems.push(`${path}: ref must be the change request id.`);
  }
}
if (problems.length) {
  console.error(`lib/seo-overrides.json has ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`lib/seo-overrides.json: ${Object.keys(table).length} page(s), all valid.`);
