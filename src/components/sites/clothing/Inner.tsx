import { preload } from "react-dom";
import Trail from "@/components/Trail";
import Link from "next/link";
import { GROUP_NAME, to, type Business, type Category, productPath } from "@/config/businesses";
import { QuoteBlock, Crumbs } from "../Blocks";
import { clothingGarments, type SiteProduct } from "@/lib/catalog";
import type { Facts } from "@/lib/settings";
import In from "../kit/In";
import StyleRange from "@/components/StyleRange";
import { styles } from "@/content/styles";
import { categorySeo, productSeo } from "@/content/productSeo";
import { library } from "@/content/fabrics";
import ClothingPageHero from "./PageHero";
import ProductWall from "./ProductWall";
import ProductStage from "./ProductStage";
import { Arrow, CtaBand, Head, hungFor, rangeFor } from "./parts";

type Shop = Business & { products: SiteProduct[] };
const quote = () => to("clothing", "/quote");

/** The shared quote form, arriving from both sides with the order sheet swinging on its pin. */
export function Quote(props: Omit<React.ComponentProps<typeof QuoteBlock>, "slug">) {
  return <In className="cs-quote"><QuoteBlock slug="clothing" {...props} /></In>;
}

export async function CategoryView({ b, c, facts }: { b: Shop; c: Category; facts: Facts }) {
  const garments = await clothingGarments();
  const path = `/products/category/${c.id}`;
  const seo = categorySeo[c.id];
  return (
    <div className="cs">
      <ClothingPageHero title={seo?.h1 ?? c.label} lede={c.blurb} rail={rangeFor(c.id, garments)} showroom>
        <Crumbs slug="clothing" path={`/clothing${path}`} items={[["Home", "/"], ["Products", "/products"], [c.label, path]]} />
      </ClothingPageHero>
      <section className="cs-sec" aria-label={`${c.label} products`}><div className="wrap"><ProductWall facts={facts} garments={garments} products={b.products.filter((p) => p.category === c.id)} /></div></section>
      {seo && (
        <section className="about-sec" aria-label={`About ${c.label.toLowerCase()}`}>
          <div className="wrap narrow prose">
            {seo.sections.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}
            <h2>Minimum order and timing</h2>
            <p>{`The minimum is ${facts.moq} pieces per style. A first sample takes about ${facts.sampleDays} days after the brief is approved, and bulk production ${facts.leadWeeks} weeks after you approve the sample.`}</p>
            <Links list={seo.links} />
          </div>
        </section>
      )}
      <Quote facts={facts} category={c.label} heading={`Get a quote for ${c.label.toLowerCase()}.`} />
    </div>
  );
}

const Links = ({ list }: { list: [string, string][] }) => (
  <nav className="seo-links" aria-label="Related pages">{list.map(([href, label]) => <Link key={href} href={to("clothing", href)}>{label}</Link>)}</nav>
);

export async function ProductView({ b, c, p, facts, price, copy }: { b: Shop; c: Category; p: SiteProduct; facts: Facts; price: string; copy: { h?: string; p: string }[] }) {
  const garments = await clothingGarments();
  const garment = garments.find((g) => g.id === p.id);
  const seo = productSeo[p.id];
  const cloth = library.filter((x) => seo?.fabrics.includes(x.id));
  const moq = p.moq || facts.moq;
  const wa = facts.whatsapp.replace(/\D/g, "");
  // always three before the closing card: a short line is topped up from the others, denim first
  const line = b.products.filter((x) => x.category === p.category && x.id !== p.id);
  const others = b.products.filter((x) => x.category !== p.category).sort((x, y) => Number(y.id === "denim") - Number(x.id === "denim"));
  const more = [...line, ...others].slice(0, 3);
  const spec: [string, React.ReactNode][] = [
    ["Material", [p.material, p.weight].filter((x, i) => x && (i === 0 || !p.material.includes(x))).join(", ")],
    ["Price range", price],
    ["Options", p.options],
    ["Finishing", p.finishes.length > 0 && <ul className="cs-chips">{p.finishes.map((f) => <li key={f}>{f}</li>)}</ul>],
  ];
  return (
    <div className="cs">
      <section className="cs-product dark">
        <div className="wrap">
          <Crumbs slug="clothing" path={`/clothing/products/${p.id}`} items={[["Home", "/"], ["Products", "/products"], [c.label, `/products/category/${c.id}`], [p.name, productPath(p.id)]]} />
          <div className="cs-product-in">
            {/* keyed so that moving to another garment starts it again from its own colour and front view */}
            {garment ? <ProductStage key={garment.id} garment={garment} /> : <div />}
            <div className="cs-product-text">
              <h1>{seo?.h1 ?? p.name}</h1>
              <p className="cs-lede">{p.tagline}</p>
              {/* the details read as the hang tag on this garment */}
              <div className="cs-tag">
                <ul className="cs-key">
                  <li><b>{p.moq || facts.moq} pieces</b><span>minimum order</span></li>
                  <li><b>{facts.sampleDays} days</b><span>to a first sample after the brief is approved</span></li>
                  <li><b>{facts.leadWeeks} weeks</b><span>bulk production</span></li>
                </ul>
                <dl className="cs-spec">
                  {spec.filter(([, v]) => v).map(([k, v], i) => <div key={k} style={{ "--i": i } as React.CSSProperties}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <div className="cs-actions"><a href="#quote" className="cs-pill solid">Request a quote <Arrow /></a><Link href={to("clothing", "/process")} className="cs-pill">How we work</Link></div>
              </div>
            </div>
          </div>
          {copy.length > 0 && <div className="prose cs-copy">{copy.map((x, i) => <div key={i}>{x.h && <h2>{x.h}</h2>}<p>{x.p}</p></div>)}</div>}
        </div>
      </section>
      {styles[p.id] && (
        <section className="st-sec" aria-labelledby="st-h">
          <div className="wrap"><Head id="st-h" title={`${p.name} styles we make`} /><StyleRange id={p.id} /></div>
        </section>
      )}
      {seo && (
        <section className="about-sec" aria-labelledby="about-h">
          <div className="wrap narrow prose">
            <h2 id="about-h">{seo.h2}</h2>
            <p>{seo.intro}</p>
            <h2>Customisation options</h2>
            <ul>{seo.custom.map((x) => <li key={x}>{x}</li>)}</ul>
            <h2>Fabric and GSM options</h2>
            <p>{`Usual for this garment: ${p.material}${p.weight ? `, ${p.weight}` : ""}.`}</p>
            {cloth.length > 0 && <>
              <ul>{cloth.map((x) => <li key={x.id}><b>{x.name}</b>: {x.content}; {Math.min(...x.gsm)} to {Math.max(...x.gsm)} gsm</li>)}</ul>
              <p>These are common options from our <Link href={to("clothing", "/fabrics")}>fabric library</Link>. The exact blend and weight are confirmed with a swatch.</p>
            </>}
            <h2>Minimum order, sample and bulk production</h2>
            <ol>
              <li>{`The minimum order is ${moq} pieces per style.`}</li>
              <li>{`A first sample takes about ${facts.sampleDays} days after your brief or tech pack is approved. ${seo.sample}`}</li>
              <li>{`Bulk production takes about ${facts.leadWeeks} weeks after you approve the sample. Transit time is extra.`}</li>
            </ol>
            <h2>Questions buyers ask</h2>
            {seo.faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
            <h2>What to send for a quote</h2>
            <p>{seo.send}</p>
            <div className="seo-cta">
              <a href="#quote" className="cs-pill solid">Request a quote <Arrow /></a>
              {wa && <a href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hello, I would like a quote for: ${p.name}`)}`} rel="noopener" className="cs-pill">Ask on WhatsApp</a>}
            </div>
            <Links list={seo.links} />
          </div>
        </section>
      )}
      {more.length > 0 && (
        <section className="cs-sec" aria-labelledby="more-h">
          <div className="wrap"><Head id="more-h" title={line.length < 3 ? "More garments we make" : `More ${c.label.toLowerCase()}`} /><ProductWall facts={facts} garments={garments} products={more} /></div>
        </section>
      )}
      <Quote facts={facts} category={c.label} details={`Product: ${p.name}. `} heading={`Get a quote for this ${p.name.toLowerCase()}.`} />
    </div>
  );
}

// What each stage picture in public/process shows, in order.
const STAGE_ALT = ["Hoodie sketch with fabric swatches and a tape measure", "Paper sewing patterns pinned on navy fabric", "Sewing machine stitching navy twill", "Folded sweatshirts with blank hang tags", "Stacked shipping cartons"];

export function ProcessView({ steps, facts }: { steps: { title: string; text: string }[]; facts: Facts }) {
  preload("/process/hero.webp", { as: "image", fetchPriority: "high" });
  // One note per stage. Steps edited in the SEO panel can change in number, and then the notes would not match.
  const notes = steps.length === 5 ? ["Starts with your sketch or tech pack", `Sample in about ${facts.sampleDays} days`, `Bulk run takes ${facts.leadWeeks} weeks`, "Every carton lot inspected", "Your carton and barcode spec"] : [];
  const vars = (i: number) => ({ "--i": i }) as React.CSSProperties;
  return (
    <div className="cs">
      <section className="pr-hero dark">
        <div className="wrap">
          <Trail path="/process" label="Process" />
          <h1>From your brief to shipped cartons</h1>
          <p>{`A sample about ${facts.sampleDays} days after the brief is agreed. Bulk production ${facts.leadWeeks} weeks after you approve it.`}</p>
          <nav aria-label="Jump to a stage">
            <ol className="pr-rail">
              {steps.map((x, i) => <li key={x.title} style={vars(i)}><a href={`#stage-${i + 1}`}><b>{i + 1}</b>{x.title}</a></li>)}
            </ol>
          </nav>
        </div>
      </section>
      <section className="cs-sec" aria-label="Stages of an order">
        <ol className="wrap pr-steps">
          {steps.map((x, i) => (
            <In as="li" key={x.title} id={`stage-${i + 1}`}>
              {/* five pictures, one per stage; extra steps reuse them */}
              <figure><img src={`/process/${(i % 5) + 1}.webp`} alt={STAGE_ALT[i % 5]} width={1536} height={1024} loading="lazy" /></figure>
              <span className="pr-knot" aria-hidden="true">{i + 1}</span>
              <div><h2>{x.title}</h2><p>{x.text}</p>{notes[i] && <small>{notes[i]}</small>}</div>
            </In>
          ))}
        </ol>
      </section>
      <section className="pr-end" aria-labelledby="pr-end-h">
        <div className="wrap pr-card dark">
          <h2 id="pr-end-h">Start with your brief.</h2>
          <ul>
            {[[`${facts.moq}`, "pieces minimum per style"], [`${facts.sampleDays} days`, "to a first sample"], [`${facts.leadWeeks} weeks`, "bulk production after approval"]].map(([big, text]) => <li key={text}><b>{big}</b><span>{text}</span></li>)}
          </ul>
          <div><Link href={quote()} className="cs-pill solid">Start with a quote request <Arrow /></Link><Link href={to("clothing", "/fabrics")} className="cs-pill">See the fabrics</Link></div>
        </div>
      </section>
    </div>
  );
}

export function ContactView({ facts }: { facts: Facts }) {
  preload("/process/1.webp", { as: "image", fetchPriority: "high" });
  const wa = facts.whatsapp.replace(/\D/g, "");
  const chat = wa ? `https://wa.me/${wa}` : "";
  const ways: [title: string, value: string, note: string, action: string, href: string][] = [
    ["Email", facts.email, "Send sketches, tech packs and reference photos.", "Write to us", `mailto:${facts.email}`],
    ...(chat ? [["WhatsApp", facts.whatsapp, "Quick questions and photos of a garment you like.", "Start a chat", chat] as [string, string, string, string, string]] : []),
    ["Quote request", "Four short steps", "Product, quantity and target price.", "Open the form", quote()],
  ];
  const place = "Sialkot, Pakistan";
  return (
    <div className="cs">
      <section className="pr-hero ct-hero dark" aria-labelledby="contact-top">
        <div className="wrap">
          <Trail path="/contact" label="Contact" />
          <h1 id="contact-top">Talk to our clothing factory in Sialkot.</h1>
          <p>Our factory is in {place}. For pricing, the quote form gets you the fastest useful answer.</p>
          <div className="cs-actions">
            <Link href={quote()} className="cs-pill solid">Request a quote <Arrow /></Link>
            {chat && <a href={chat} rel="noopener" className="cs-pill">Chat on WhatsApp</a>}
          </div>
        </div>
      </section>
      <section className="cs-sec" aria-labelledby="ways-h">
        <div className="wrap">
          <h2 id="ways-h" className="ct-h">Choose how to reach us</h2>
          <In as="ul" className="ct-ways">
            {ways.map(([title, value, note, action, href], i) => (
              <li key={title} style={{ "--i": i } as React.CSSProperties}>
                <a href={href}>
                  <h3>{title}</h3><b>{value}</b><span>{note}</span>
                  <small>{action} <Arrow /></small>
                </a>
              </li>
            ))}
          </In>
        </div>
      </section>
      <section className="ct-where" aria-labelledby="where-h">
        <div className="wrap">
          <div className="ct-card dark">
            <h2 id="where-h">Where we are</h2>
            <address>{GROUP_NAME}<br />{place}</address>
            <p>{facts.hours} (Pakistan time).</p>
            <a className="cs-pill solid" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps <Arrow /></a>
          </div>
          {/* shortcut: shows the city only; put the street address in `place` once the owner gives it */}
          <iframe title={`Map of ${place}`} src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&z=12&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </div>
  );
}
