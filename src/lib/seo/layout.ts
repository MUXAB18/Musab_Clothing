// The header and footer of the three categories: what ships with the code, and how saved changes are cleaned.
import { servicePages } from "@/content/services";
import { to, GROUP_NAME, GROUP_TAGLINE, businesses, type Slug } from "@/config/businesses";
import { lines } from "@/config/site";
import { block, line, list, rec, safeUrl, webUrl } from "./types";

export type NavLink = { label: string; href: string };
export type MenuLink = NavLink & { note: string };
export type HeaderLayout = { logo: string; bar: NavLink[]; menu: MenuLink[]; button: NavLink };
export type FooterLayout = {
  logo: string; tagline: string; address: string; map: string; phone: string; email: string;
  columns: { title: string; links: NavLink[] }[]; highlights: string; copyright: string; legal: NavLink[]; payments: string;
};
export type SiteLayouts = Partial<Record<Slug, { header?: HeaderLayout; footer?: FooterLayout }>>;

export function defaultHeader(slug: Slug): HeaderLayout {
  const c = (path: string) => to(slug, path);
  const l = (href: string, label: string): NavLink => ({ href, label });
  const m = (href: string, label: string, note: string): MenuLink => ({ href, label, note });
  const end = [m(c("/about"), "About", "Who we are and how we work"), m(c("/blog"), "Blog", slug === "clothing" ? "Guides on tech packs, fabrics and finishes" : "Buyer guides")];
  const contact = m(c("/contact"), "Contact", "Email us or send a quote request");
  return {
    logo: "/logo-musab-clothing-light.png", button: l(c("/#quote"), "Request a quote"),
    bar: [l("#top", "Home"), l(c("/products"), "Products"), l(c("/fabrics"), "Fabrics"), l(c("/process"), "Process")],
    menu: [m(c("/#top"), "Home", "Back to the start"), m(c("/products"), "Products", "Every garment we make, with colours and options"),
      m(c("/products/category/streetwear"), "Streetwear", "T-shirts, polos, hoodies and denim"), m(c("/products/category/uniforms"), "Uniforms", "Blazers, scrubs and workwear"), m(c("/products/category/sportswear"), "Sportswear", "Jerseys, teamwear and activewear"), m(c("/fabrics"), "Fabrics", "Compare weight, feel and decoration options"),
      m(c("/private-label"), "Private label", "Your design, your labels, our production"), m(c("/services"), "Printing and embroidery", "Ways to put your artwork on a garment"),
      m(c("/process"), "Process", "From tech pack to shipped cartons"), m(c("/cut-and-sew"), "Cut and sew", "Made to your pattern and measurements"),
      m(c("/quality-control"), "Quality control", "How every order is checked"), m(c("/export-and-shipping"), "Export and shipping", "Where we ship and how"),
      m(c("/europe"), "Europe buyers", "Sizes, labels and shipping for Europe"), m(c("/usa"), "USA buyers", "Sizes, labels and shipping for the USA"), m(c("/faq"), "FAQ", "Quick answers for buyers"), ...end, contact],
  };
}

export function defaultFooter(slug: Slug): FooterLayout {
  const c = (path: string) => to(slug, path), l = (path: string, label: string): NavLink => ({ href: c(path), label });
  const base = { address: "", map: "", phone: "", email: "", highlights: "", payments: "" };
  return {
    ...base, legal: [l("/privacy", "Privacy policy"), l("/terms", "Terms and conditions")], logo: "/logo-musab-clothing-light.png", tagline: "Custom clothing manufacturing for brands, teams and businesses.", copyright: "© {year} Musab Clothing · All rights reserved",
    columns: [
      { title: "Products", links: [l("/products", "All products"), ...lines.slice(0, 3).map((x) => l(`/products/category/${x.id}`, x.title)), l("/products/t-shirt", "T-shirts"), l("/products/polo-shirt", "Polo shirts"), l("/products/hoodie", "Hoodies"), l("/tracksuits", "Tracksuits"), l("/products/sports-jersey", "Sports jerseys")] },
      { title: "Services", links: [l("/services", "All services"), l("/cut-and-sew", "Cut and sew"), ...servicePages.map((p) => l(p.path, p.label))] },
      { title: "Company", links: [l("/about", "About us"), l("/process", "Production process"), l("/fabrics", "Fabrics"), l("/order-terms", "Order terms"), l("/quality-control", "Quality control"), l("/export-and-shipping", "Export and shipping"), l("/faq", "FAQ"), l("/blog", "Guides"), l("/contact", "Contact")] },
      { title: "Markets", links: [l("/europe", "Europe buyers"), l("/usa", "USA buyers")] },
      { title: "Guides", links: [l("/manufacturing-guide", "Buyer questions"), l("/minimum-order-quantity", "Minimum order"), l("/start-a-clothing-brand", "Starting a brand"), l("/puff-printing", "Puff printing")] },
    ],
  };
}

const nav = (v: unknown): NavLink | null => { const x = rec(v), label = line(x.label, 80), href = safeUrl(x.href); return label && href ? { label, href } : null; };
const menu = (v: unknown): MenuLink | null => { const n = nav(v); return n ? { ...n, note: line(rec(v).note, 160) } : null; };
export function cleanHeader(v: unknown, fallback: HeaderLayout): HeaderLayout {
  const h = rec(v);
  return { logo: webUrl(h.logo) || fallback.logo, bar: list(h.bar, nav, 7), menu: list(h.menu, menu, 18), button: nav(h.button) ?? fallback.button };
}
export function cleanFooter(v: unknown, fallback: FooterLayout): FooterLayout {
  const f = rec(v);
  return {
    logo: webUrl(f.logo) || fallback.logo, tagline: line(f.tagline, 300), address: block(f.address, 400), map: webUrl(f.map), phone: line(f.phone, 60), email: line(f.email, 160),
    columns: list(f.columns, (x) => { const col = rec(x), title = line(col.title, 80), links = list(col.links, nav, 20); return title && links.length ? { title, links } : null; }, 4),
    highlights: block(f.highlights, 600), copyright: line(f.copyright, 200), legal: list(f.legal, nav, 10), payments: line(f.payments, 300),
  };
}
