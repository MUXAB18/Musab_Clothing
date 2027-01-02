import { NextResponse, type NextRequest } from "next/server";
import { cleanPath, mainUrl, productId, SITE } from "@/config/businesses";

// Clothing has its own designed pages; these extra ones come from the shared set.
const SHARED_FOR_CLOTHING = /^\/(process|contact|quote|products\/.+)\/?$/;

// Redirects set in the SEO panel. They are read through the site's own address and kept for 5 minutes,
// which keeps the number of database queries low. A failed read is tried again after 15 seconds,
// and the page is shown normally if they cannot be read.
let known: Record<string, [string, number]> = {}, nextRead = 0;
async function redirects(req: NextRequest) {
  if (Date.now() < nextRead) return known;
  nextRead = Date.now() + 15_000;
  // Only a local address is taken from the request: a made-up Host header must not choose where the list comes from.
  const local = ["localhost", "127.0.0.1"].includes(req.nextUrl.hostname);
  try {
    const res = await fetch(new URL("/api/redirects", local ? req.nextUrl.origin : mainUrl()), { signal: AbortSignal.timeout(2500), cache: "no-store" });
    if (res.ok) { known = await res.json(); nextRead = Date.now() + 5 * 60_000; }
  } catch { /* keep the last list */ }
  return known;
}

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const rewrite = (path: string) => { const url = req.nextUrl.clone(); url.pathname = path; return NextResponse.rewrite(url); };

  // Every correction (www, extra slashes, the old /clothing folder, panel redirects) is made in one hop.
  const bare = pathname.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");
  const [, first] = bare.split("/");
  const stripped = first === SITE ? bare.slice(SITE.length + 1) || "/" : bare;
  const panel = /^\/(admin|automation|seopanel)(\/|$)/i.test(bare);
  // Capital letters and the old short product names are corrected too. The panels keep their addresses.
  const path = panel ? stripped : cleanPath(stripped);
  const www = req.headers.get("host") === "www.musabclothing.com";
  let to = www || path !== pathname ? path + search : "", code = 308;
  if (!panel) {
    const map = await redirects(req);
    let hit = map[bare] ?? map[path];
    if (hit) {
      code = hit[1] === 302 ? 302 : 301;
      // One panel redirect can lead to another: go straight to the end.
      for (let i = 0; i < 5 && map[hit[0]]; i++) { hit = map[hit[0]]; if (hit[1] === 302) code = 302; }
      const target = hit[0].startsWith("/") ? cleanPath(hit[0]) : hit[0];
      to = target.startsWith("/") && !/[?#]/.test(target) ? target + search : target;
    }
  }
  if (to) return NextResponse.redirect(new URL(to, www ? "https://musabclothing.com" : req.url), code);

  // The SEO panel is the same on every domain and guards itself.
  if (pathname === "/seopanel" || pathname.startsWith("/seopanel/")) return NextResponse.next();
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return NextResponse.next();
  // Old .html and .php addresses are matched only so that they can be redirected.
  if (/\.(html?|php|aspx)$/.test(pathname)) return NextResponse.next();

  // The social automation pages are the same on every domain. Signed-out visitors go straight to sign-in;
  // the pages themselves check that the session is genuine.
  if (pathname === "/automation" || pathname.startsWith("/automation/")) {
    if (req.cookies.has("mci_session")) return NextResponse.next();
    const url = req.nextUrl.clone(); url.pathname = "/admin/login"; url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }

  // The internal folder is not a public address.
  if (pathname === "/sites" || pathname.startsWith("/sites/")) return rewrite("/not-found");

  if (req.headers.get("accept")?.includes("text/markdown")) {
    const url = req.nextUrl.clone(); url.pathname = "/api/markdown";
    const headers = new Headers(req.headers); headers.set("x-markdown-path", bare);
    return NextResponse.rewrite(url, { request: { headers } });
  }

  const rest = bare === "/" ? "" : bare.replace(/^\/products\/([^/]+)$/, (_, v: string) => `/products/${productId(v)}`);
  return rewrite(SITE !== "clothing" || SHARED_FOR_CLOTHING.test(rest) ? `/sites/${SITE}${rest}` : `/clothing${rest}`);
}
export const config = { matcher: ["/((?!api|admin|unsubscribe|_next|.*\\.[\\w]+$).*)", "/((?!api|_next).*\\.(?:html|htm|php|aspx))"] };
