// The company has one website with three categories. Safe to import anywhere.
import { SLUGS, businesses, isSlug, type Slug } from "@/config/businesses";

export const CATEGORIES = SLUGS.map((slug) => ({ slug, name: businesses[slug].trade }));
export const categoryName = (slug: string | null | undefined) => (slug && Object.hasOwn(businesses, slug) ? businesses[slug as Slug].trade : "No category");
/** The choices for an existing record: a retired category stays listed, so saving does not move the record. */
export const categoriesFor = (current: string) =>
  CATEGORIES.some((c) => c.slug === current) || !Object.hasOwn(businesses, current) ? CATEGORIES : [...CATEGORIES, { slug: current as Slug, name: categoryName(current) }];
export const pickCategory = (v: string | null | undefined): Slug | null => (isSlug(v) ? v : null);
