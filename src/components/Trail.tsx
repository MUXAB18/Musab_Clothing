import { Crumbs } from "@/components/sites/Blocks";

// The section a page sits under, where its address alone does not say.
const SERVICES: [string, string] = ["Services", "/services"];
const parent = (path: string): [string, string] | null =>
  path.startsWith("/services/") || path === "/puff-printing" ? SERVICES
    : path.startsWith("/blog/") ? ["Guides", "/blog"]
    : path === "/tracksuits" ? ["Products", "/products"] : null;

/** The breadcrumb line at the top of a page, with its structured data. */
export default function Trail({ path, label }: { path: string; label: string }) {
  const up = parent(path);
  return <div className="trail"><Crumbs slug="clothing" path={`/clothing${path}`} items={[["Home", "/"], ...(up ? [up] : []), [label, path]]} /></div>;
}
