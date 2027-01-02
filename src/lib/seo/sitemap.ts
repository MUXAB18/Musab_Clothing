import { db } from "@/db";
import { seoPages } from "@/db/schema";
import { allPages, type PageInfo } from "./pages";
import { allPageSeo, getGlobal } from "./store";
import { absolute, effective } from "./meta";
import { emptyPage, FREQUENCIES } from "./types";

const PRIORITY: Record<PageInfo["kind"], number> = { home: 0.9, page: 0.7, category: 0.8, product: 0.8, post: 0.5 };

// shortcut: the day the wording shipped with the code last changed. Bump it when that wording changes; edits made in the panels are dated from the database.
const CONTENT_UPDATED = new Date("2027-01-02");

/** Every page with its sitemap settings, included or not. */
export async function sitemapEntries() {
  const [pages, saved, g, edited] = await Promise.all([
    allPages(), allPageSeo(), getGlobal(),
    db.select({ path: seoPages.path, at: seoPages.updatedAt }).from(seoPages).then((r) => new Map(r.map((x) => [x.path, x.at])), () => new Map<string, Date>()),
  ]);
  return pages.map((p) => {
    const seo = saved.get(p.path) ?? emptyPage(), e = effective(p, seo, g);
    // A page hidden from search, or one that names another as the original, does not belong in a sitemap.
    const reason = g.hideSite ? "The whole site is hidden" : e.noindex ? "Hidden from search" : absolute(e.canonical) !== p.url ? "Canonical points elsewhere" : seo.sitemap.exclude ? "Left out" : "";
    return {
      lastModified: new Date(Math.max(CONTENT_UPDATED.getTime(), p.updatedAt?.getTime() ?? 0, edited.get(p.path)?.getTime() ?? 0)),
      path: p.path, label: p.label, section: p.section, slug: p.slug, url: p.url, included: !reason, reason, excluded: seo.sitemap.exclude,
      priority: seo.sitemap.priority ? Number(seo.sitemap.priority) : p.kind === "home" ? 1 : PRIORITY[p.kind],
      changeFrequency: (seo.sitemap.frequency || "monthly") as (typeof FREQUENCIES)[number],
    };
  });
}
