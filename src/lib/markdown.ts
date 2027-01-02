// The page's main content as Markdown, for AI agents that ask for it instead of HTML.
import { find, isElement, parse, type Node } from "@/lib/seo/html";

const SKIP = new Set(["script", "style", "svg", "noscript", "template", "form", "button", "select", "textarea", "input", "nav", "canvas", "iframe"]);
const BLOCK = new Set(["p", "div", "section", "article", "header", "footer", "figure", "figcaption", "blockquote", "ul", "ol", "table", "details", "summary", "main", "aside", "dl", "dt", "dd"]);

export function toMarkdown(html: string, base: string) {
  const root = parse(html);
  const write = (n: Node): string => {
    if (!isElement(n)) return n.text.replace(/\s+/g, " ");
    if (SKIP.has(n.tag) || "hidden" in n.attrs || n.attrs["aria-hidden"] === "true") return "";
    const inner = n.children.map(write).join("");
    const line = inner.replace(/\s+/g, " ").trim();
    if (/^h[1-6]$/.test(n.tag)) return line ? `\n\n${"#".repeat(Number(n.tag[1]))} ${line}\n\n` : "";
    if (n.tag === "a") return line && n.attrs.href && !n.attrs.href.startsWith("#") ? `[${line}](${new URL(n.attrs.href, base).href}) ` : inner;
    if (n.tag === "li") return line ? `\n- ${line.replace(/#{1,6} /g, "")}` : ""; // a card heading inside a list item
    if (n.tag === "tr") return `\n| ${n.children.filter(isElement).map((c) => write(c).replace(/\s+/g, " ").trim()).join(" | ")} |`;
    if (n.tag === "br") return "\n";
    return BLOCK.has(n.tag) ? `\n\n${inner}\n\n` : `${inner} `;
  };
  const text = write(find(root, (e) => e.tag === "main")[0] ?? find(root, (e) => e.tag === "body")[0] ?? root);
  return text.replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/ ([.,;:!?])/g, "$1").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
