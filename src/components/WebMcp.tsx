"use client";
// Offers the site's read-only tools to an AI agent built into the visitor's browser (WebMCP).
import { useEffect } from "react";
import { AGENT_TOOLS } from "@/lib/agent-tools";

type ModelContext = { registerTool: (tool: object, options?: { signal: AbortSignal }) => unknown };

export default function WebMcp() {
  useEffect(() => {
    // The draft moved from navigator to document; browsers ship one or the other.
    const context = (navigator as { modelContext?: ModelContext }).modelContext ?? (document as { modelContext?: ModelContext }).modelContext;
    if (!context) return;
    const stop = new AbortController();
    for (const tool of AGENT_TOOLS) {
      const execute = async (args: object) => {
        const res = await fetch("/api/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: tool.name, arguments: args } }) });
        return (await res.json()).result;
      };
      // A browser that refuses a tool must not break the page.
      Promise.resolve().then(() => context.registerTool({ ...tool, annotations: { readOnlyHint: true }, execute }, { signal: stop.signal })).catch(() => {});
    }
    return () => stop.abort();
  }, []);
  return null;
}
