// A small MCP server (Streamable HTTP, no sessions). It gives out only what the public pages already say,
// so any origin may call it and no sign-in is asked for.
import { GROUP_NAME, SITE, mainUrl, productPath } from "@/config/businesses";
import { factory } from "@/config/site";
import { AGENT_SERVER, AGENT_TOOLS } from "@/lib/agent-tools";
import { getProducts } from "@/lib/catalog";
import { getFacts } from "@/lib/settings";

export const dynamic = "force-dynamic";
const PROTOCOLS = ["2025-06-18", "2025-03-26"];
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version" };

async function run(name: string, args: Record<string, unknown>) {
  if (name === "get_company_info") {
    const f = await getFacts(SITE);
    return {
      name: "Musab Clothing", legalName: GROUP_NAME, website: mainUrl(), location: "Sialkot, Pakistan", since: factory.since, exports: factory.exports,
      minimumOrderPiecesPerStyle: f.moq, sampleDays: f.sampleDays, bulkWeeksAfterSampleApproval: f.leadWeeks,
      email: f.email, phone: f.whatsapp, quoteForm: `${mainUrl()}/quote`,
    };
  }
  const products = await getProducts(SITE);
  return products.filter((p) => !args.category || p.category === args.category)
    .map((p) => ({ name: p.name, category: p.category, url: `${mainUrl()}${productPath(p.id)}`, fabric: p.material, weight: p.weight, options: p.options, decoration: p.finishes }));
}

const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
const fail = (id: unknown, code: number, message: string) => reply({ jsonrpc: "2.0", id, error: { code, message } });

export async function POST(req: Request) {
  let msg: { jsonrpc?: string; id?: unknown; method?: string; params?: { name?: string; arguments?: Record<string, unknown>; protocolVersion?: string } };
  try { msg = await req.json(); } catch { return fail(null, -32700, "Parse error"); }
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return fail(null, -32600, "Invalid request");
  const { id, method, params } = msg;
  if (id === undefined) return new Response(null, { status: 202, headers: cors }); // a notification
  const ok = (result: unknown) => reply({ jsonrpc: "2.0", id, result });
  if (method === "initialize") return ok({ protocolVersion: PROTOCOLS.includes(params?.protocolVersion ?? "") ? params!.protocolVersion : PROTOCOLS[0], capabilities: { tools: {} }, serverInfo: AGENT_SERVER });
  if (method === "ping") return ok({});
  if (method === "tools/list") return ok({ tools: AGENT_TOOLS });
  if (method === "tools/call") {
    const tool = AGENT_TOOLS.find((t) => t.name === params?.name);
    if (!tool) return fail(id, -32602, "Unknown tool");
    return ok({ content: [{ type: "text", text: JSON.stringify(await run(tool.name, params?.arguments ?? {})) }] });
  }
  return fail(id, -32601, "Method not found");
}
export const OPTIONS = () => new Response(null, { status: 204, headers: cors });
