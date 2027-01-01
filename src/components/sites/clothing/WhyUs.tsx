import Link from "next/link";
import { factory } from "@/config/site";
import { to } from "@/config/businesses";
import In from "../kit/In";
import { Arrow } from "./parts";

/** Why a buyer would pick this factory: only things the owner has confirmed. */
export default function WhyUs({ minOrder, sampleDays }: { minOrder: number; sampleDays: number }) {
  const reasons = [
    [`Since ${factory.since}`, "Our own factory", "Cutting, sewing, printing and embroidery in Sialkot, Pakistan."],
    [`${sampleDays} days`, "Sample first", "Nothing goes into bulk before you approve your sample."],
    [`${factory.checks.length} checks`, "Quality you can follow", "On the fabric, during sewing and before packing."],
    [`${minOrder} pieces`, "Clear minimum", "Per style. Testing a new design? Tell us in your request."],
    ["Your label", "Made as your own", "Your design, your labels and your carton and barcode spec."],
    ["Exports", "Shipped abroad", `We ship to Europe, the Middle East, the USA and Canada.`],
  ];
  return (
    <section id="why" className="cs why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="why-head">
          <h2 id="why-h">Why choose us</h2>
          <p>A factory you deal with directly, with a person answering every request.</p>
          <Link href={to("clothing", "/about")} className="why-more">About our factory <Arrow /></Link>
        </div>
        <In as="ul" className="why-list">
          {reasons.map(([big, title, text], i) => <li key={title} style={{ "--i": i } as React.CSSProperties}><b>{big}</b><h3>{title}</h3><p>{text}</p></li>)}
        </In>
      </div>
    </section>
  );
}
