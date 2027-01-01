import Link from "next/link";
import { to } from "@/config/businesses";
import GarmentImage, { type Garment } from "@/components/GarmentImage";
import { Arrow, CtaBand as Band, Head as Heading } from "../kit/parts";

export { Arrow };
export const Head = (props: Omit<React.ComponentProps<typeof Heading>, "p">) => <Heading p="cs" {...props} />;
export const CtaBand = (props: Omit<React.ComponentProps<typeof Band>, "p">) => <Band p="cs" {...props} />;

// The three garments hung for each line, each in one of its own colours.
const HUNG: Record<string, [id: string, colour: number][]> = {
  streetwear: [["tee", 2], ["hoodie", 0], ["denim", 0]],
  uniforms: [["blazer", 0], ["scrubs", 0], ["industrial", 0]],
  sportswear: [["jersey", 1], ["team", 2], ["track", 0]],
};

/** The garments to hang for a line: the chosen three where the catalogue still has them, otherwise its first ones. */
export function hungFor(category: string, garments: Garment[]) {
  const chosen = (HUNG[category] ?? []).flatMap(([id, c]) => garments.filter((g) => g.id === id && g.category === category).map((g) => ({ g, color: g.colors?.[c] })));
  if (chosen.length === 3) return chosen;
  const rest = garments.filter((g) => g.category === category && !g.drawn && !chosen.some((x) => x.g.id === g.id)).map((g) => ({ g, color: g.colors?.[0] }));
  return [...chosen, ...rest].slice(0, 3);
}

/** A clothes rail with garments on hooks. Decoration only, unless `named`: then each garment is a labelled link to its product. */
export function Rail({ items, named }: { items: ReturnType<typeof hungFor>; named?: boolean }) {
  return (
    <div className={`cs-rail ${named ? "named" : ""}`} aria-hidden={named ? undefined : true}>
      <span className="cs-bar" aria-hidden="true" />
      <div className={`cs-hung n${items.length}`}>
        {items.map(({ g, color }, n) => {
          const hung = (
            <span className="cs-swing">
              <i className="cs-hook" aria-hidden="true" />
              <span className="cs-garment" aria-hidden="true"><GarmentImage p={g} view="front" color={color} /></span>
            </span>
          );
          const style = { "--n": n } as React.CSSProperties;
          return named
            ? <Link key={g.id} href={to("clothing", `/products/${g.id}`)} className="cs-hang" style={style}>{hung}<span className="cs-name">{g.name}</span></Link>
            : <span key={g.id} className="cs-hang" style={style}>{hung}</span>;
        })}
      </div>
    </div>
  );
}
