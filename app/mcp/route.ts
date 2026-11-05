import { handleRpc } from "@/lib/mcp";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-session-id",
};
const MAX_BODY = 100_000;

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

// This server keeps no sessions and sends no server-initiated messages, so GET is not offered.
export function GET() {
  return new Response("This MCP endpoint accepts POST requests (Streamable HTTP).\n", { status: 405, headers: { ...CORS, allow: "POST, OPTIONS", "content-type": "text/plain" } });
}

export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > MAX_BODY) return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } }, { status: 413, headers: CORS });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
  }
  const messages = Array.isArray(body) ? body : [body];
  const replies = messages.map(handleRpc).filter((r) => r !== null);
  if (replies.length === 0) return new Response(null, { status: 202, headers: CORS });
  return Response.json(Array.isArray(body) ? replies : replies[0], { headers: CORS });
}
