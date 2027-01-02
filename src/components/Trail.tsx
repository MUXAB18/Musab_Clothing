import { Crumbs } from "@/components/sites/Blocks";

// The page hierarchy. Addresses are flat, so the section each page belongs to is listed here.
// The section pages (/services, /blog, /about) link to these lists, so every trail can also be walked downwards.
export const GUIDE_PAGES = ["/manufacturing-guide", "/choose-a-clothing-manufacturer", "/oem-clothing-manufacturing", "/clothing-manufacturing-cost",
  "/minimum-order-quantity", "/production-lead-time", "/hoodie-fabrics", "/start-a-clothing-brand", "/puff-printing"];
export const COMPANY_PAGES = ["/process", "/quality-control", "/export-and-shipping", "/order-terms", "/faq"];

const parent = (path: string): [string, string] | null =>
  path.startsWith("/services/") || path === "/private-label" || path === "/cut-and-sew" ? ["Services", "/services"]
    : path.startsWith("/blog/") || GUIDE_PAGES.includes(path) ? ["Guides", "/blog"]
    : COMPANY_PAGES.includes(path) ? ["About us", "/about"]
    : path === "/tracksuits" ? ["Products", "/products"] : null;

/** The breadcrumb line at the top of a page, with its structured data. */
export default function Trail({ path, label }: { path: string; label: string }) {
  const up = parent(path);
  return <div className="trail"><Crumbs slug="clothing" path={`/clothing${path}`} items={[["Home", "/"], ...(up ? [up] : []), [label, path]]} /></div>;
}
