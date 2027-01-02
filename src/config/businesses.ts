// One config object per business. Safe to import from middleware and client code.
// MOQ, price ranges and contact details are DEFAULTS: change them in Admin > Settings.
import { products as garments } from "@/content/products";

export type Slug = "clothing";
// This website sells custom clothing only, served from the root of its address.
export const SITE: Slug = "clothing";
export const SLUGS: Slug[] = [SITE];
export const GROUP_NAME = "Musab Industries & Co.";
export const GROUP_TAGLINE = "Manufacturer & Exporter | Custom Clothing | Sialkot, Pakistan";

export type CatalogProduct = {
  id: string; name: string; category: string; tagline: string;
  material: string; options: string; finishes: string[]; image?: string;
};
export type Category = { id: string; label: string; blurb: string; sub: string[] };

export type Business = {
  slug: Slug;
  name: string;
  trade: string; // short label used in titles
  headline: string;
  description: string;
  madeWhat: string; // sentence fragment: "<name> makes <madeWhat>."
  categories: Category[];
  products: CatalogProduct[];
  process: { title: string; text: string }[];
  quoteIdeas: string[];
  keywords: string[];
  defaults: { moq: number; sampleDays: number; leadWeeks: string; priceMin: number | null; priceMax: number | null };
};

export const businesses: Record<Slug, Business> = {
  clothing: {
    slug: "clothing",
    name: "Musab Clothing",
    trade: "Custom clothing",
    headline: "Custom clothing manufacturer",
    description: "Custom clothing manufacturer in Sialkot, Pakistan: t-shirts, hoodies, denim, uniforms, sportswear and private label garments for brands and retailers.",
    madeWhat: "streetwear, uniforms, sportswear and private label garments",
    categories: [
      { id: "streetwear", label: "Streetwear and casual", blurb: "T-shirts, hoodies and denim.", sub: ["T-shirt", "Polo shirt", "Hoodie", "Sweatshirt", "Denim"] },
      { id: "uniforms", label: "Uniforms and workwear", blurb: "Corporate, healthcare and industrial uniforms.", sub: ["Blazer", "Scrubs", "Industrial"] },
      { id: "sportswear", label: "Sportswear", blurb: "Jerseys, teamwear, activewear and track sets.", sub: ["Jersey", "Team wear", "Activewear", "Track jacket", "Trousers", "Shorts"] },
    ],
    products: garments.map((g) => ({ id: g.id, name: g.name, category: g.category, tagline: g.tagline, material: `${g.fabric}, ${g.weight}`, options: g.options, finishes: g.decoration, image: `/${g.id}-front.webp` })),
    process: [
      { title: "Brief and tech pack", text: "Send a sketch, a reference garment or a full tech pack. We confirm fabric, fit and trims." },
      { title: "Pattern and sample", text: "Patternmaking and a sample in your fabric, shipped for approval before any bulk run." },
      { title: "Cutting and sewing", text: "Fabric is cut in lays, sewn and measured against the approved sample." },
      { title: "Finishing and checks", text: "Pressing, labels, packing and a final inspection on every carton lot." },
      { title: "Shipping", text: "Packed to your carton and barcode specification and dispatched with full paperwork." },
    ],
    quoteIdeas: ["Screen print", "Embroidery", "Custom labels", "Specific fabric", "Size ratio", "Target date"],
    keywords: ["custom hoodie manufacturer Pakistan", "private label clothing manufacturer", "sportswear manufacturer Sialkot"],
    defaults: { moq: 100, sampleDays: 10, leadWeeks: "4 to 6", priceMin: null, priceMax: null },
  },
};

/** Any category a stored record may have, retired ones included. */
export const isKnown = (v: unknown): v is Slug => typeof v === "string" && Object.hasOwn(businesses, v);
/** A category read from the database. One that no longer exists falls back to this website's own. */
export const knownSlug = (v: string | null | undefined): Slug => (isKnown(v) ? v : SITE);
export const isSlug = (v: unknown): v is Slug => typeof v === "string" && (SLUGS as string[]).includes(v);

/** Link to a page: to("clothing", "/products"). The category is served from the root. */
export function to(_slug: Slug, path = "/") {
  return path;
}

/** The category a request or page belongs to: always this website's. */
export const businessFromPath = (_host: string, _pathname: string): Slug => SITE;

/**
 * Readable addresses for the built-in products whose short code says little. The code still names the
 * pictures and the stored records; only the address differs. Old addresses redirect permanently.
 */
export const PRODUCT_SLUGS: Record<string, string> = {
  tee: "t-shirt", polo: "polo-shirt", denim: "denim-jacket", industrial: "work-jacket",
  jersey: "sports-jersey", team: "team-shirt", active: "activewear", track: "track-jacket",
  trackpants: "track-trousers", shorts: "sports-shorts",
};
const own = (map: Record<string, string>, k: string) => (Object.hasOwn(map, k) ? map[k] : k);
const PRODUCT_IDS: Record<string, string> = Object.fromEntries(Object.entries(PRODUCT_SLUGS).map(([id, slug]) => [slug, id]));
/** The address of a product's page. */
export const productPath = (id: string) => `/products/${own(PRODUCT_SLUGS, id)}`;
/** The product a readable address stands for. */
export const productId = (slug: string) => own(PRODUCT_IDS, slug);
const onProduct = (path: string, change: (v: string) => string) => path.replace(/^\/products\/([^/?#]+)(?=$|[?#])/, (_, v: string) => `/products/${change(v)}`);
/** The one spelling of a public address: small letters, and the readable product name. */
export const cleanPath = (path: string) => onProduct(path.toLowerCase(), (v) => own(PRODUCT_SLUGS, v));

/** The SEO panel files pages under /<category>/...; this is the address a visitor uses for one. */
export const publicPath = (key: string) => (key === `/${SITE}` ? "/" : key.startsWith(`/${SITE}/`) ? onProduct(key.slice(SITE.length + 1), (v) => own(PRODUCT_SLUGS, v)) : key);
/** The reverse of publicPath: the name the SEO panel files a visitor's address under. */
export const pageKey = (path: string) => `/${SITE}${path === "/" ? "" : onProduct(path, productId)}`;
/** Public address of this website. */
export const mainUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
/** The one address form used everywhere: no trailing slash. Addresses on other websites are left as they are. */
export const noSlash = (url: string) => (/^\/(?!\/)/.test(url) || url.startsWith(`${mainUrl()}/`) ? url.replace(/^([^?#]*?[^/?#])\/+(?=$|[?#])/, "$1") : url);
