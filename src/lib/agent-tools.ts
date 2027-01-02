// The tools AI agents may use, shared by the MCP server and the in-browser (WebMCP) registration. All read only.
export const AGENT_SERVER = { name: "musab-clothing", title: "Musab Clothing", version: "1.0.0" };
export const AGENT_TOOLS = [
  {
    name: "get_company_info",
    description: "Musab Clothing's company facts: location, minimum order, sample and bulk timing, export markets and contact details.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_products",
    description: "The garments Musab Clothing manufactures to order, with fabric, options, decoration methods and page address.",
    inputSchema: { type: "object", properties: { category: { type: "string", enum: ["streetwear", "uniforms", "sportswear"], description: "Only this range. Leave out for all." } } },
  },
];
