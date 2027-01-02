// What the SEO panel adds inside a page: structured data, extra meta tags and a text block above the footer.
import { buildSchema } from "@/lib/seo/types";
import { getPageSeo, getGlobal } from "@/lib/seo/store";
import { findPage } from "@/lib/seo/pages";
import { jsonLd } from "@/lib/site-page";
import { businesses, mainUrl } from "@/config/businesses";
import { getFacts } from "@/lib/settings";
import { organization, orgId, websiteId } from "@/lib/seo/organization";

/** A piece of structured data the page already has. Hidden when switched off in the panel. */
export async function BuiltIn({ path, id, data }: { path: string; id: string; data: object }) {
  if ((await getPageSeo(path)).hiddenSchema.includes(id)) return null;
  // Name, logo, phone and profiles entered under Global settings describe the company everywhere.
  let out = data;
  if (id === "organization") {
    const g = await getGlobal(), b = g.business;
    const sameAs = [...Object.values(g.social), ...b.profiles.split("\n")].filter(Boolean);
    const address = Object.fromEntries(Object.entries({ streetAddress: b.street, addressLocality: b.city, addressRegion: b.region, postalCode: b.postalCode, addressCountry: b.country }).filter(([, v]) => v));
    out = {
      ...data, ...(b.name && path === "/" ? { name: b.name } : {}), ...(b.logo ? { logo: b.logo } : {}), ...(b.phone ? { telephone: b.phone } : {}), ...(b.email ? { email: b.email } : {}),
      ...(b.description && path === "/" ? { description: b.description } : {}), ...(b.priceRange ? { priceRange: b.priceRange } : {}), ...(sameAs.length ? { sameAs } : {}),
      ...(Object.keys(address).length ? { address: { "@type": "PostalAddress", ...address } } : {}),
    };
  }
  return <script type="application/ld+json" data-seo={id} dangerouslySetInnerHTML={jsonLd(out)} />;
}

export default async function SeoExtras({ path }: { path: string }) {
  const page = await findPage(path);
  if (!page) return null;
  const seo = await getPageSeo(path);
  const post = page.kind === "post" ? await postSchema(path) : [];
  // The two front pages write their own organization block; every other page that has one gets it here.
  const org = page.slug && page.path !== "/clothing" && page.builtIn.includes("organization") ? page.slug : null;
  const facts = org ? await getFacts(org) : null;
  const blocks = [...seo.schema, ...post].map(buildSchema).filter((x): x is object => !!x);
  // A post with no article block of its own still says what it is and who published it.
  if (page.kind === "post" && !blocks.some((b) => /Article|BlogPosting/.test(JSON.stringify(b)))) {
    const publisher = { "@type": "Organization", name: businesses[page.slug!].name, url: mainUrl() };
    blocks.push({ "@context": "https://schema.org", "@type": "BlogPosting", headline: page.title, description: page.description, mainEntityOfPage: page.url, author: publisher, publisher });
  }
  // Says what this page is and whose site it is on, unless the panel has its own block for that.
  const has = (type: string) => blocks.some((b) => (b as { "@type"?: string })["@type"] === type);
  if (page.slug && page.path === "/clothing" && !has("WebSite")) blocks.push({ "@context": "https://schema.org", "@type": "WebSite", "@id": websiteId(), name: businesses[page.slug].name, url: mainUrl(), publisher: { "@id": orgId() } });
  if (!has("WebPage")) blocks.push({ "@context": "https://schema.org", "@type": "WebPage", "@id": `${page.url}#webpage`, url: page.url, name: seo.title || page.title, description: seo.description || page.description, inLanguage: "en", isPartOf: { "@id": websiteId() }, publisher: { "@id": orgId() } });
  return (
    <>
      {org && facts && <BuiltIn path={path} id="organization" data={organization(businesses[org].name, facts.email, facts.whatsapp, businesses[org].description)} />}
      {blocks.map((b, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(b)} />)}
      {/* React moves these into the head. */}
      {seo.meta.map((m) => <meta key={`${m.attr}:${m.key}`} {...{ [m.attr]: m.key }} content={m.content} />)}
      {seo.extra && <div className="seo-extra"><div className="wrap prose" dangerouslySetInnerHTML={{ __html: seo.extra }} /></div>}
    </>
  );
}

async function postSchema(path: string) {
  const { sitePosts } = await import("@/lib/seo/blog");
  const [, slug, , id] = path.split("/");
  return (await sitePosts(slug as "clothing")).find((p) => p.slug === id)?.data?.schema ?? [];
}
