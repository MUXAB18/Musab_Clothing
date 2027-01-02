import { preload } from "react-dom";
import Trail from "@/components/Trail";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import { to } from "@/config/businesses";
import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import In from "@/components/sites/kit/In";
import { Arrow } from "@/components/sites/clothing/parts";
import { faqs } from "@/config/site";
import { getFacts } from "@/lib/settings";

export const generateMetadata = () => seoMeta("/clothing/order-terms");

export default async function OrderTerms() {
  preload("/process/5.webp", { as: "image", fetchPriority: "high" });
  const f = await getFacts("clothing");
  const go = (path: string) => to("clothing", path);
  const vars = (i: number) => ({ "--i": i }) as React.CSSProperties;
  const terms = [
    [`${f.moq}`, "pieces", "Minimum order per style", "Testing a new design? Tell us in your request and we will talk through the options."],
    [`${f.sampleDays}`, "days", "First sample", "Counted from the day you approve the tech pack. We ship the sample for your approval."],
    [`${f.leadWeeks}`, "weeks", "Bulk production", "Counted from the day you approve the sample. Quantity, fabric and decoration change the exact time."],
  ];
  const line = [
    ["You send the brief", "A sketch, a reference garment or a full tech pack."],
    [`Sample in about ${f.sampleDays} days`, "Made in your fabric and shipped to you."],
    ["You approve it", "Nothing goes into bulk before this."],
    [`Bulk in ${f.leadWeeks} weeks`, "Measured against your approved sample."],
    ["We ship", "Packed to your carton and barcode specification."],
  ];
  // the home page answers that point at "the form above" or "the swatches above" do not belong here
  const questions = faqs({ minOrder: f.moq, sampleDays: f.sampleDays, leadWeeks: f.leadWeeks }).filter((x) => !x.a.includes(" above"));
  return (
    <>
      <Header />
      <main id="main" className="cs">
        <section className="pr-hero ot-hero dark" aria-labelledby="terms-top">
          <div className="wrap">
            <Trail path="/order-terms" label="Order terms" />
            <h1 id="terms-top">Order terms, stated up front.</h1>
            <p>How much you need to order, how long it takes and what happens in between.</p>
          </div>
        </section>

        <section className="ot-terms" aria-label="The three terms">
          <In as="ul" className="wrap">
            {terms.map(([big, unit, title, text], i) => <li key={title} style={vars(i)}><b>{big}<small>{unit}</small></b><h2>{title}</h2><p>{text}</p></li>)}
          </In>
        </section>

        <section className="cs-sec" aria-labelledby="line-h">
          <div className="wrap">
            <h2 id="line-h" className="ot-h">From your brief to your door</h2>
            <In as="ol" className="ot-line">
              {line.map(([title, text], i) => <li key={title} style={vars(i)}><span aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
            </In>
            <Link href={go("/process")} className="cs-pill">See each stage of the process <Arrow /></Link>
          </div>
        </section>

        <section className="ot-ask" aria-labelledby="ask-h">
          <div className="wrap">
            <h2 id="ask-h" className="ot-h">Questions buyers ask</h2>
            <div>{questions.map((x) => <details key={x.q} name="terms"><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
          </div>
        </section>

        <section className="pr-end" aria-labelledby="terms-end-h">
          <div className="wrap pr-card dark">
            <h2 id="terms-end-h">Terms work for you?</h2>
            <p className="ot-sub">A person reads every request and replies by email.</p>
            <div className="ot-go"><Link href={go("/quote")} className="cs-pill solid">Request a quote <Arrow /></Link><Link href={go("/contact")} className="cs-pill">Ask a question</Link></div>
          </div>
        </section>
        <SeoExtras path="/clothing/order-terms" />
      </main>
      <SiteFooter />
    </>
  );
}
