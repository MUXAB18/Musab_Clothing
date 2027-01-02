import { factory, site } from "@/config/site";
import { GROUP_NAME } from "@/config/businesses";
import { getFacts } from "@/lib/settings";
import { allPages, ROOT, SECTIONS } from "./pages";
import { allPageSeo, getGlobal } from "./store";
import { absolute, effective } from "./meta";
import { emptyPage } from "./types";

/** The summary for AI assistants when none has been written by hand. */
export async function autoLlms() {
  const [pages, saved, g, f] = await Promise.all([allPages(), allPageSeo(), getGlobal(), getFacts("clothing")]);
  if (g.hideSite) return `# ${g.siteName || site.name}\n`;
  const listed = pages.map((p) => ({ p, e: effective(p, saved.get(p.path) ?? emptyPage(), g) })).filter((x) => x.e.indexable);
  const parts = SECTIONS.map((s) => {
    const own = listed.filter((x) => x.p.section === s);
    return own.length ? `## ${s}\n\n${own.map((x) => `- [${x.e.title}](${absolute(x.e.canonical)}): ${x.e.description}`).join("\n")}` : "";
  }).filter(Boolean);
  const facts = [
    `Business: ${g.siteName || site.name}, registered as ${GROUP_NAME}`,
    "Type: custom clothing manufacturer for business buyers (private label and OEM)",
    `Factory: Sialkot, Pakistan, since ${factory.since}`,
    "Products: t-shirts, polo shirts, hoodies, sweatshirts, denim jackets, blazers, medical scrubs, workwear, sports jerseys, teamwear, activewear, tracksuits, shorts",
    "Decoration: screen printing, embroidery, sublimation, heat transfer, woven and printed labels, garment dye and wash",
    `Minimum order: ${f.moq} pieces per style`,
    `Timing: first sample about ${f.sampleDays} days, bulk about ${f.leadWeeks} weeks after sample approval`,
    `Exports: ${factory.exports.join(", ")}`,
    `Contact: ${f.email}`,
    ...(f.whatsapp ? [`Phone and WhatsApp: ${f.whatsapp}`] : []),
  ].map((x) => `- ${x}`).join("\n");
  return `# ${g.siteName || site.name}\n\n> ${g.description || ROOT.description}\n\n## Company facts\n\n${facts}\n\n${parts.join("\n\n")}\n`;
}
