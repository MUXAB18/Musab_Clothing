// Every public page the SEO panel manages, with the values it has before anyone changes it.
import { servicePages } from "@/content/services";
import { infoPages } from "@/content/info";
import { cache } from "react";
import { SITE, SLUGS, businesses, mainUrl, type Slug } from "@/config/businesses";
import { getProducts } from "@/lib/catalog";
import { productCopies } from "@/lib/content";
import { getFacts } from "@/lib/settings";
import { sitePosts } from "./blog";

export type PageInfo = {
  path: string; label: string; section: string; slug: Slug | null; url: string;
  kind: "home" | "page" | "category" | "product" | "post";
  /** The title without the brand ending; home pages carry their whole title. */
  title: string; fullTitle: string; description: string;
  image: string; canonical: string; noindex: boolean;
  /** Structured data the page already has, which the panel can switch off. */
  builtIn: string[];
};

export const SECTIONS = [...SLUGS.map((s) => businesses[s].trade), "Product types", "Products", "Blog"];
const CLOTHING: Record<string, [label: string, title: string, description: string]> = {
  "": ["Home", "Custom clothing manufacturer in Sialkot, Pakistan | Musab Clothing", "Musab Clothing is a clothing manufacturer in Sialkot, Pakistan, making custom streetwear, uniforms, sportswear and private label since 2019."],
  "/products": ["Products", "Products", "T-shirts, polo shirts, hoodies, sweatshirts, denim jackets, blazers, scrubs, work jackets, jerseys, team wear, track suits and shorts, made to your design by Musab Clothing."],
  "/fabrics": ["Fabrics", "Fabrics", "Jersey, piqué, French terry, fleece, rib, poly mesh, twill, denim and ripstop. Compare weight, breathability, warmth and decoration options before you order."],
  "/about": ["About us", "About us", "About Musab Clothing: our own clothing factory in Sialkot, Pakistan since 2019, exporting to Europe, the Middle East, the USA and Canada."],
  "/order-terms": ["Order terms", "Order terms", "Minimum order, sample time and bulk production time at Musab Clothing, and the steps from your brief to shipping."],
  "/blog": ["Guides", "Guides", "Practical guides on tech packs, fabrics and decoration from a custom clothing manufacturer."],
  ...Object.fromEntries(servicePages.map((p): [string, [string, string, string]] => [p.path, [p.label, p.title, p.description]])),
};

/** Site-wide defaults: the home page's own words. */
export const ROOT = { title: CLOTHING[""][1], description: CLOTHING[""][2] };

/** The picture a page shares when it has none of its own. */
const SHARE: Record<Slug, string> = { clothing: "/hoodie-front.webp" };

const section = cache(async (slug: Slug): Promise<PageInfo[]> => {
  const b = businesses[slug], name = b.trade;
  const [products, posts, facts] = await Promise.all([getProducts(slug), sitePosts(slug), getFacts(slug)]);
  const make = (rest: string, label: string, title: string, description: string, over: Partial<PageInfo> = {}): PageInfo => ({
    path: `/${slug}${rest}`, url: `${mainUrl()}${rest}`, slug, section: name, kind: "page", label, title, fullTitle: `${title} | ${b.name}`, description,
    image: "", canonical: "", noindex: false, builtIn: ["organization"], ...over,
  });
  const known = (rest: string, over: Partial<PageInfo> = {}) => make(rest, CLOTHING[rest][0], CLOTHING[rest][1], CLOTHING[rest][2], over);
  const home = slug === "clothing"
    ? known("", { kind: "home", fullTitle: CLOTHING[""][1], builtIn: ["organization", "faq"] })
    : make("", "Home", `${b.headline} in Sialkot | ${b.name}`, b.description, { kind: "home", fullTitle: `${b.headline} in Sialkot | ${b.name}` });
  const listing = slug === "clothing" ? [known("/products"), known("/fabrics"), known("/about"), known("/order-terms"), known("/blog"), ...servicePages.map((p) => known(p.path))] : [
    make("/products", "Products", `${name} products`, `${products.slice(0, 4).map((p) => p.name).join(", ")} and more. Made to order in Sialkot, Pakistan.`),
    make("/about", "About", "About the factory", `${b.name} makes ${b.madeWhat} in Sialkot, Pakistan.`),
    make("/blog", "Blog", "Buyer guides", `Plain-language buyer guides from ${b.name} on briefing, specifying and ordering ${b.madeWhat.replace("private label ", "")}.`),
  ];
  const copies = await productCopies(slug);
  const withShare = (pages: PageInfo[]) => pages.map((pg) => (pg.image ? pg : { ...pg, image: SHARE[slug] }));
  return withShare([
    home, ...listing,
    ...infoPages(facts).map((p) => make(p.path, p.label, p.title, p.description)),
    make("/process", "Process", "Production process", `How an order moves at ${b.name}: from brief and sample to packed cartons.`),
    make("/contact", "Contact", "Contact the factory", `Contact ${b.name} in Sialkot, Pakistan about ${b.madeWhat}.`),
    make("/quote", "Request a quote", "Request a quote", `Request a quote from ${b.name}. Minimum order ${facts.moq} pieces.`),
    ...b.categories.map((c) => make(`/products/category/${c.id}`, c.label, `${c.label} manufacturer`, `${c.blurb} Private label and made to order by ${b.name} in Sialkot, Pakistan.`, { kind: "category", section: "Product types", builtIn: ["organization", "breadcrumbs"] })),
    ...products.map((p) => make(`/products/${p.id}`, p.name, copies.get(p.id)?.title || (p.id === "trackpants" ? "Jogger and track trousers manufacturer" : `${p.name} manufacturer`), copies.get(p.id)?.excerpt || `${p.name} made to order by ${b.name} in Sialkot, Pakistan. ${p.tagline}`,
      { kind: "product", section: "Products", image: p.image ?? "", builtIn: ["organization", "product", "breadcrumbs"] })),
    ...posts.map((p) => {
      const d = p.data, over: Partial<PageInfo> = { kind: "post", section: "Blog", builtIn: ["organization"], image: d?.shareImage || d?.cover || "", canonical: d?.canonical ?? "", noindex: !!d?.noindex };
      return make(`/blog/${p.slug}`, p.title, d?.metaTitle || p.title, d?.metaDescription || p.excerpt, over);
    }),
  ]);
});

export const allPages = cache(async (): Promise<PageInfo[]> => (await Promise.all(SLUGS.map(section))).flat());
export const findPage = cache(async (path: string) => {
  const slug = SLUGS.find((s) => path === `/${s}` || path.startsWith(`/${s}/`));
  return slug ? (await section(slug)).find((p) => p.path === path) ?? null : null;
});
