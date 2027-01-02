import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/seo/sitemap";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await sitemapEntries()).filter((e) => e.included).map(({ url, priority, changeFrequency, lastModified }) => ({ url, priority, changeFrequency, lastModified }));
}
