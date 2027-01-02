import Link from "next/link";
import { to, type Category, productPath } from "@/config/businesses";
import GarmentImage, { type Garment } from "@/components/GarmentImage";
import type { SiteProduct } from "@/lib/catalog";
import type { Facts } from "@/lib/settings";
import { productMoq } from "@/lib/site-page";
import Shelf from "../kit/Shelf";
import { Arrow } from "./parts";

/** Product cards: the front of each garment, turning to its back under the pointer. */
export default function ProductWall({ products, garments, facts, tabs, first }: { products: SiteProduct[]; garments: Garment[]; facts: Facts; tabs?: Category[]; first?: number }) {
  return (
    <Shelf
      p="cs"
      first={first}
      tabs={tabs?.filter((c) => products.some((p) => p.category === c.id)).map((c) => ({ id: c.id, label: c.label }))}
      ask={{ href: to("clothing", "/quote"), title: "Something else in mind?", text: "Send a sketch, a reference garment or a tech pack." }}
      items={products.map((p) => {
        const g = garments.find((x) => x.id === p.id);
        return {
          id: p.id,
          group: p.category,
          node: (
            <Link href={to("clothing", productPath(p.id))} className="cs-card" aria-label={`${p.name}. ${p.tagline} Minimum ${productMoq(facts, p)} pieces.`}>
              <span className="cs-art">
                {g && (
                  <>
                    <span className="cs-front"><GarmentImage p={g} view="front" /></span>
                    {!g.photo && !g.drawn && <span className="cs-back"><GarmentImage p={g} view="back" /></span>}
                  </>
                )}
              </span>
              <span className="cs-card-text">
                <b>{p.name}</b>
                <span>{p.tagline}</span>
                <small>Minimum {productMoq(facts, p)} pieces <i aria-hidden="true"><Arrow /></i></small>
              </span>
            </Link>
          ),
        };
      })}
    />
  );
}
