// Reached only through the middleware, when a request for a page asks for Markdown.
import { mainUrl } from "@/config/businesses";
import { toMarkdown } from "@/lib/markdown";

export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const path = req.headers.get("x-markdown-path") ?? "";
  // As in the middleware, a made-up Host header must not choose which site is read.
  const here = new URL(req.url);
  const origin = ["localhost", "127.0.0.1"].includes(here.hostname) ? here.origin : mainUrl();
  const url = path.startsWith("/") ? new URL(path, origin) : null;
  if (!url || url.origin !== new URL(origin).origin) return new Response("Not found", { status: 404 });
  const page = await fetch(url, { headers: { Accept: "text/html" }, redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(10_000) });
  if (!page.headers.get("content-type")?.includes("text/html")) return new Response("Not found", { status: 404 });
  // Not cached, so that a shared cache can never hand Markdown to a browser.
  return new Response(toMarkdown(await page.text(), url.href), { status: page.status, headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "private, no-store", Vary: "Accept" } });
}
