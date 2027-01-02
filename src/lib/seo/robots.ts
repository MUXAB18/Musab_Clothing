import { mainUrl } from "@/config/businesses";
import { getGlobal, getRobots } from "./store";

/** Always blocked, whatever is added in the panel. */
export const BUILT_IN = ["/admin", "/automation", "/seopanel", "/api", "/unsubscribe"];

export async function robotsRules() {
  const [g, r] = await Promise.all([getGlobal(), getRobots()]);
  if (g.hideSite) return { hidden: true, rules: [{ userAgent: "*", disallow: ["/"] }] };
  const split = (s: string) => s.split("\n").filter(Boolean);
  return {
    hidden: false,
    rules: [
      // Pictures added in the panels stay readable although the rest of /api is closed.
      { userAgent: "*", allow: ["/", "/api/media/", "/api/seo-media/", "/api/mcp", ...r.allow], disallow: [...BUILT_IN, ...r.disallow] },
      // A crawler with its own group ignores the general one, so the private areas are repeated.
      ...r.bots.map((b) => ({ userAgent: b.agent, ...(b.allow ? { allow: split(b.allow) } : {}), disallow: [...new Set([...BUILT_IN, ...split(b.disallow)])] })),
    ],
  };
}

/** How the content may be used once crawled (contentsignals.org): shown in search, not used to train models. */
export const CONTENT_SIGNAL = "search=yes, ai-train=no";

/** The robots.txt file itself. Every group carries the signal, because a crawler reads only its own group. */
export async function robotsText() {
  const { rules, hidden } = await robotsRules();
  const lines = (k: string, v?: string[]) => (v ?? []).map((x) => `${k}: ${x}`);
  const groups = rules.map((r) => [`User-Agent: ${r.userAgent}`, ...(hidden ? [] : [`Content-Signal: ${CONTENT_SIGNAL}`]), ...lines("Allow", "allow" in r ? r.allow : undefined), ...lines("Disallow", r.disallow)].join("\n"));
  return [...groups, ...(hidden ? [] : [`Sitemap: ${mainUrl()}/sitemap.xml`])].join("\n\n") + "\n";
}
