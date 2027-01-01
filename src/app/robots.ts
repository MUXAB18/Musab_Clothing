import type { MetadataRoute } from "next";
import { mainUrl } from "@/config/businesses";
import { robotsRules } from "@/lib/seo/robots";

export const dynamic = "force-dynamic";
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { rules, hidden } = await robotsRules();
  return { rules, ...(hidden ? {} : { sitemap: `${mainUrl()}/sitemap.xml` }) };
}
