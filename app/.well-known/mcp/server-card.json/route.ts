import { SITE } from "@/lib/site";
import { MCP_VERSION } from "@/lib/mcp";

// MCP Server Card (SEP-1649): tells agents what this site's MCP server is and where to reach it.
export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: "2025-06-18",
    name: "rapid-plumbers-dubai",
    title: SITE.name,
    description: `Read-only information about ${SITE.name}: plumbing services, areas served in Dubai, FAQs and contact details.`,
    serverInfo: { name: "rapid-plumbers-dubai", title: SITE.name, version: MCP_VERSION },
    websiteUrl: SITE.url,
    endpoint: `${SITE.url}/mcp`,
    transport: { type: "streamable-http", endpoint: `${SITE.url}/mcp` },
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: ["list_services", "get_service", "list_areas", "get_area", "get_faqs", "get_contact_info"],
  };
  return new Response(JSON.stringify(card, null, 2), {
    headers: { "content-type": "application/json", "access-control-allow-origin": "*", "cache-control": "public, max-age=3600" },
  });
}
