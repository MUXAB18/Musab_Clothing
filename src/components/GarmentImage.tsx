import type { Product } from "@/content/products";

const isDark = (hex: string) => { const n = parseInt(hex.slice(1), 16); return 0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255) < 128; };

export type View = "front" | "side" | "back";
/** What a visitor can choose. The second side is the side picture mirrored. */
export const ANGLES: { label: string; view: View; flip?: boolean }[] = [{ label: "Front", view: "front" }, { label: "Side", view: "side" }, { label: "Back", view: "back" }, { label: "Other side", view: "side", flip: true }];
/** A built-in garment, one with a photo uploaded in the admin panel, or a new one that has no photo yet. */
export type Garment = Product & { photo?: string; drawn?: boolean };

/** Renders a garment photo. Real-finish garments show as is; white garments are tinted through a mask. */
export default function GarmentImage({ p, view, color, trim, priority }: { p: Garment; view: View; color?: string; trim?: string; priority?: boolean }) {
  // The main picture on a product page is what the visitor waits for, so it is not held back.
  const load = priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const };
  // eslint-disable-next-line @next/next/no-img-element
  if (p.photo) return <img className="gi-img gi-raw" src={p.photo} alt={priority ? `Custom ${p.name.toLowerCase()}` : ""} draggable={false} {...load} />;
  if (p.drawn) return <span className="gi-none">Photo coming soon</span>;
  const src = `/${p.id}-${view}.webp`;
  // Only the main picture is described; the others repeat a garment already named beside them.
  const alt = priority ? `Custom ${p.name.toLowerCase()}, ${view} view` : "";
  // the logo layers come from scripts/add-logos.py; the side view has none (it is also shown mirrored)
  const logo = (tone: "light" | "dark") => view !== "side" && (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="gi-img" src={`/${p.id}-${view}-logo-${tone}.webp`} alt="" draggable={false} {...load} />
  );
  if (!p.tint) {
    // eslint-disable-next-line @next/next/no-img-element
    return <><img className="gi-img gi-raw" src={src} alt={alt} draggable={false} {...load} />{logo("light")}</>;
  }
  const mask = p.tint === "mask" ? `/${p.id}-${view}-tint.webp` : src;
  const mask2 = `/${p.id}-${view}-tint2.webp`;
  const m = (u: string) => ({ WebkitMaskImage: `url(${u})`, maskImage: `url(${u})` });
  return (
    <>
      <span className="gi-tint" style={{ background: color ?? p.colors![0], ...m(mask) }} />
      {p.tint2 && <span className="gi-tint" style={{ background: trim ?? p.trimColors![0], ...m(mask2) }} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={p.tint2 ? "gi-img gi-mul gi-two" : "gi-img gi-mul"} src={src} alt={alt} draggable={false} {...load} />
      {logo(isDark(color ?? p.colors![0]) ? "light" : "dark")}
    </>
  );
}
