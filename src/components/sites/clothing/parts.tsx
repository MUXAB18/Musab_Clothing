import Link from "next/link";
import { to, productPath } from "@/config/businesses";
import GarmentImage, { type Garment } from "@/components/GarmentImage";
import { Arrow, CtaBand as Band, Head as Heading } from "../kit/parts";

export { Arrow };
export const Head = (props: Omit<React.ComponentProps<typeof Heading>, "p">) => <Heading p="cs" {...props} />;
export const CtaBand = (props: Omit<React.ComponentProps<typeof Band>, "p">) => <Band p="cs" {...props} />;

// The three garments hung for each line. Every garment is shown in white, its first colour.
const HUNG: Record<string, string[]> = {
  streetwear: ["tee", "hoodie", "denim"],
  uniforms: ["blazer", "scrubs", "industrial"],
  sportswear: ["jersey", "team", "track"],
};

/** The garments to hang for a line: the chosen three where the catalogue still has them, otherwise its first ones. */
export function hungFor(category: string, garments: Garment[]) {
  const chosen = (HUNG[category] ?? []).flatMap((id) => garments.filter((g) => g.id === id && g.category === category));
  const rest = garments.filter((g) => g.category === category && !g.drawn && !chosen.includes(g));
  return [...chosen, ...rest].slice(0, 3).map((g) => ({ g, color: g.colors?.[0] }));
}

/** Every garment in a line. */
export function rangeFor(category: string, garments: Garment[]) {
  return garments.filter((g) => g.category === category && !g.drawn).map((g) => ({ g, color: g.colors?.[0] }));
}

/** A clothes rail with garments on hooks. Decoration only, unless `named`: then each garment is a labelled link to its product. */
export function Rail({ items, named }: { items: ReturnType<typeof hungFor>; named?: boolean }) {
  return (
    <div className={`cs-rail ${named ? "named" : ""}`} aria-hidden={named ? undefined : true}>
      <span className="cs-bar" aria-hidden="true" />
      <div className={`cs-hung n${items.length}`} style={{ "--count": items.length } as React.CSSProperties}>
        {items.map(({ g, color }, n) => {
          const hung = (
            <span className="cs-swing">
              <i className="cs-hook" aria-hidden="true" />
              <span className="cs-garment" aria-hidden="true"><GarmentImage p={g} view="front" color={color} priority={named && n < 3} /></span>
            </span>
          );
          const style = { "--n": n } as React.CSSProperties;
          return named
            ? <Link key={g.id} href={to("clothing", productPath(g.id))} className="cs-hang" style={style}>{hung}<span className="cs-name">{g.name}</span></Link>
            : <span key={g.id} className="cs-hang" style={style}>{hung}</span>;
        })}
      </div>
    </div>
  );
}
