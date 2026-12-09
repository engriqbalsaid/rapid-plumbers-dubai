// A small, read-only MCP server (Streamable HTTP, JSON responses, no sessions).
// It only returns public business information; nothing here can send messages or change data.
import { SITE } from "./site";
import { contactInfo, listServices, getService, listAreas, getArea, listFaqs } from "./agent";

export const MCP_VERSION = "1.0.0";
const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];

type Json = Record<string, unknown>;
type Tool = { name: string; title: string; description: string; inputSchema: Json; run: (args: Json) => unknown };

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const noArgs = { type: "object", properties: {}, additionalProperties: false };
const bySlug = (what: string) => ({
  type: "object",
  properties: { slug: { type: "string", description: `The ${what} slug, as returned by the list tool.` } },
  required: ["slug"],
  additionalProperties: false,
});

const TOOLS: Tool[] = [
  { name: "list_services", title: "List plumbing services", description: "All plumbing services offered in Dubai, with a short summary and page URL.", inputSchema: noArgs, run: () => listServices() },
  { name: "get_service", title: "Get service details", description: "Full details of one service: what is included, when to call, tips, pricing approach and FAQs.", inputSchema: bySlug("service"), run: (a) => getService(String(a.slug ?? "")) },
  { name: "list_areas", title: "List areas served", description: "The Dubai communities the business covers.", inputSchema: noArgs, run: () => listAreas() },
  { name: "get_area", title: "Get area details", description: "Details for one served area: property types and common plumbing jobs.", inputSchema: bySlug("area"), run: (a) => getArea(String(a.slug ?? "")) },
  {
    name: "get_faqs",
    title: "Get frequently asked questions",
    description: "Answers about booking, pricing, emergencies and coverage.",
    inputSchema: { type: "object", properties: { limit: { type: "integer", minimum: 1, maximum: 50, description: "Maximum number of questions to return." } }, additionalProperties: false },
    run: (a) => listFaqs(typeof a.limit === "number" ? a.limit : 20),
  },
  { name: "get_contact_info", title: "Get contact and booking details", description: "Phone, WhatsApp, email, opening hours and the page to book a plumber.", inputSchema: noArgs, run: () => contactInfo() },
];

const err = (id: unknown, code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
const ok = (id: unknown, result: unknown) => ({ jsonrpc: "2.0", id, result });

/** Handles one JSON-RPC message. Returns null for notifications (no response is sent). */
export function handleRpc(msg: unknown): unknown | null {
  if (!msg || typeof msg !== "object" || (msg as Json).jsonrpc !== "2.0" || typeof (msg as Json).method !== "string") return err(null, -32600, "Invalid request");
  const { id, method, params } = msg as { id?: unknown; method: string; params?: Json };
  const isNotification = id === undefined;

  if (method === "initialize") {
    const asked = String(params?.protocolVersion ?? "");
    return ok(id, {
      protocolVersion: SUPPORTED_PROTOCOLS.includes(asked) ? asked : SUPPORTED_PROTOCOLS[0],
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: "rapid-plumbers-dubai", title: SITE.name, version: MCP_VERSION },
      instructions: `Read-only information about ${SITE.name}, a plumbing service in Dubai, open 8 AM to 8 PM, seven days a week. To book, give the customer the phone, WhatsApp or booking-page details from get_contact_info.`,
    });
  }
  if (method === "ping") return isNotification ? null : ok(id, {});
  if (method.startsWith("notifications/")) return null;
  if (isNotification) return null;

  if (method === "tools/list") {
    return ok(id, { tools: TOOLS.map(({ name, title, description, inputSchema }) => ({ name, title, description, inputSchema, annotations: { title, ...READ_ONLY } })) });
  }
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return err(id, -32602, `Unknown tool: ${String(params?.name)}`);
    const result = tool.run((params?.arguments as Json) ?? {});
    if (result === null) return ok(id, { isError: true, content: [{ type: "text", text: "Not found. Use the list tool to see valid slugs." }] });
    return ok(id, { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] });
  }
  return err(id, -32601, `Method not found: ${method}`);
}
