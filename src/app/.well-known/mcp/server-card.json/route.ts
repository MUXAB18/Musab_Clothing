// MCP Server Card (SEP-1649): lets an agent find the server without connecting first.
import { mainUrl } from "@/config/businesses";
import { AGENT_SERVER, AGENT_TOOLS } from "@/lib/agent-tools";

export const dynamic = "force-dynamic";
export function GET() {
  return Response.json({
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    ...AGENT_SERVER,
    serverInfo: AGENT_SERVER,
    description: "Public company facts and garment range of Musab Clothing, a custom clothing manufacturer in Sialkot, Pakistan.",
    protocolVersion: "2025-06-18",
    transport: { type: "streamable-http", endpoint: "/api/mcp" },
    endpoint: `${mainUrl()}/api/mcp`,
    capabilities: { tools: {} },
    authentication: { required: false },
    tools: AGENT_TOOLS,
  }, { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } });
}
