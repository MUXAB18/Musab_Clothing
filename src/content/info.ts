// Services index, FAQ, tracksuits, cut and sew, quality, export, guides, privacy and terms. Figures come from Admin > Settings.
import { GROUP_NAME } from "@/config/businesses";
import { faqs, factory } from "@/config/site";
import type { Facts } from "@/lib/settings";
import { servicePages, type ServicePageContent } from "./services";

const updated = "Last updated 2 January 2027.";
const reviewed = "2 January 2027";

const guide: [string, string] = ["/manufacturing-guide", "All buyer questions"];
const related: Record<string, [string, string][]> = {
  "/choose-a-clothing-manufacturer": [guide, ["/quality-control", "Quality control"], ["/start-a-clothing-brand", "Starting a brand"]],
  "/oem-clothing-manufacturing": [guide, ["/private-label", "Private label"], ["/cut-and-sew", "Cut and sew"]],
  "/clothing-manufacturing-cost": [guide, ["/minimum-order-quantity", "Minimum order"], ["/production-lead-time", "Production time"]],
  "/production-lead-time": [guide, ["/process", "Production process"], ["/clothing-manufacturing-cost", "What sets the price"]],
  "/hoodie-fabrics": [guide, ["/products/hoodie", "Hoodies"], ["/products/sweatshirt", "Sweatshirts"]],
  "/minimum-order-quantity": [guide, ["/clothing-manufacturing-cost", "What sets the price"]],
  "/start-a-clothing-brand": [guide, ["/choose-a-clothing-manufacturer", "Choosing a manufacturer"], ["/blog/prepare-a-tech-pack", "Tech pack guide"]],
  "/puff-printing": [guide],
  "/faq": [guide],
  "/services": [["/cut-and-sew", "Cut and sew"]],
};

export function infoPages(f: Facts): ServicePageContent[] {
  return buildPages(f).map((p) => ({ ...p, related: related[p.path] }));
}

function buildPages(f: Facts): ServicePageContent[] {
  const start = `The minimum is ${f.moq} pieces per style, and a first sample takes about ${f.sampleDays} days after the tech pack is approved.`;
  const timing = `A first sample takes about ${f.sampleDays} days after the tech pack is approved, and bulk production about ${f.leadWeeks} weeks after you approve the sample.`;
  return [
    {
      path: "/manufacturing-guide", label: "Buyer questions", title: "Clothing manufacturing guide for buyers", updated: reviewed,
      description: "Plain answers on choosing a clothing manufacturer, private label, OEM, costs, minimums, lead times, fabrics and tech packs.",
      heading: "Clothing manufacturing, answered",
      answer: `Musab Clothing is a custom clothing manufacturer in Sialkot, Pakistan, making garments to order for businesses since ${factory.since}. Start with the question you have.`,
      sections: [
        { h: "What can Musab Clothing manufacture?", p: "T-shirts, polo shirts, hoodies, sweatshirts, denim jackets, blazers, medical scrubs, workwear, sports jerseys, teamwear, activewear, tracksuits and shorts.", link: { href: "/products", label: "See all garments" } },
        { h: "How do I find a reliable clothing manufacturer?", p: "Confirm who and where they are, get the terms in writing and approve a real sample before paying for bulk.", link: { href: "/choose-a-clothing-manufacturer", label: "The full checklist" } },
        { h: "How does private label manufacturing work?", p: "The factory makes the garments and they carry your brand, labels and packing.", link: { href: "/private-label", label: "Private label clothing" } },
        { h: "What is OEM clothing manufacturing?", p: "The factory builds garments to your design and specification, sold under your name.", link: { href: "/oem-clothing-manufacturing", label: "OEM explained" } },
        { h: "How much does custom clothing cost?", p: "It depends on the garment, fabric, quantity, decoration, packing and shipping, so it is quoted per order.", link: { href: "/clothing-manufacturing-cost", label: "What sets the price" } },
        { h: "What is the minimum order quantity?", p: `${f.moq} pieces per style.`, link: { href: "/minimum-order-quantity", label: "Minimum order explained" } },
        { h: "How long does production take?", p: timing, link: { href: "/production-lead-time", label: "Timeline stage by stage" } },
        { h: "What fabrics are suitable for hoodies?", p: "French terry for three-season hoodies and brushed fleece for warm, heavy ones.", link: { href: "/hoodie-fabrics", label: "Hoodie fabrics and GSM" } },
        { h: "How do I prepare a tech pack?", p: "Include a sketch, fabric and GSM, a size chart and your artwork with its size and position.", link: { href: "/blog/prepare-a-tech-pack", label: "Tech pack guide" } },
        { h: "Embroidery or screen printing?", p: "Embroidery for small raised logos; screen printing for large flat artwork.", link: { href: "/services/embroidery", label: "Embroidery compared with printing" } },
        { h: "How can a startup launch its own clothing brand?", p: "Begin with two or three styles, write a brief and approve a sample before ordering bulk.", link: { href: "/start-a-clothing-brand", label: "Starting a brand" } },
      ],
    },
    {
      path: "/choose-a-clothing-manufacturer", label: "Choosing a manufacturer", title: "How to find a reliable clothing manufacturer", updated: reviewed,
      description: "A buyer checklist: confirm who the factory is, get minimums and timing in writing, and approve a sample before bulk.",
      heading: "How to find a reliable clothing manufacturer",
      answer: "Check who you are dealing with, get the terms in writing and approve a physical sample before you pay for a bulk order.",
      sections: [
        { h: "Who is the company, and where is it?", p: `Ask for the registered name, the city and working contact details. Ours: ${GROUP_NAME}, Sialkot, Pakistan, trading as Musab Clothing.`, link: { href: "/contact", label: "Contact the factory" } },
        { h: "Does it make your kind of garment?", p: "Ask which garments and decoration methods it handles, and whether the minimum suits your quantity.", link: { href: "/products", label: "What we make" } },
        { h: "Are the terms written down?", p: "Price, quantity, sample fee if any, timing, shipping terms and payment terms should be agreed in writing before you order." },
        { h: "Can you approve a sample first?", p: "Do not order bulk from photos alone. Check fit, fabric, stitching and decoration on a real piece." },
        { h: "How is quality checked?", p: "Ask what is checked and when. We check fabric, garments during sewing and finished pieces before packing.", link: { href: "/quality-control", label: "Our quality checks" } },
        { h: "What are warning signs?", p: "No verifiable address, refusal to sample, prices given without asking about fabric or quantity, and certificates that cannot be checked with the body that issued them." },
      ],
    },
    {
      path: "/oem-clothing-manufacturing", label: "OEM explained", title: "What is OEM clothing manufacturing?", updated: reviewed,
      description: "OEM clothing manufacturing means a factory makes garments to your design and specification. How it differs from private label.",
      heading: "OEM clothing manufacturing, explained",
      answer: "OEM (original equipment manufacturing) in clothing means a factory makes garments to your design and specification, and you sell them under your own name.",
      sections: [
        { h: "How is OEM different from private label?", p: "OEM describes making to your specification. Private label describes selling under your brand. Suppliers use the two words loosely, so state exactly what you will provide and what you expect from the factory.", link: { href: "/private-label", label: "Private label clothing" } },
        { h: "What do I provide?", p: "A tech pack is best. A sketch, reference garment or photos with measurements is enough for us to begin.", link: { href: "/blog/prepare-a-tech-pack", label: "How to prepare a tech pack" } },
        { h: "What can be specified?", p: "Fit, measurements, panels, fabric, colours, trims, decoration, labels and packing.", link: { href: "/cut-and-sew", label: "Cut and sew manufacturing" } },
        { h: "What are the steps?", p: "Brief, confirmation of fabric and trims, sample, your approval, bulk production, checks, packing and shipping.", link: { href: "/process", label: "Production process" } },
        { h: "What is the minimum and how long does it take?", p: `The minimum is ${f.moq} pieces per style. ${timing}` },
      ],
    },
    {
      path: "/clothing-manufacturing-cost", label: "Manufacturing cost", title: "What does custom clothing manufacturing cost?", updated: reviewed,
      description: "What sets the price of custom clothing: fabric, quantity, construction, decoration, labels, packing, shipping and import charges.",
      heading: "What custom clothing costs, and why",
      answer: "There is no single price. The cost per piece depends on the garment, fabric, quantity and decoration, plus shipping and import charges, so it is quoted for each order.",
      sections: [
        { h: "Fabric and weight", p: "Fibre, knit or weave and GSM set how much the cloth costs. A heavy fleece hoodie uses more material than a light t-shirt.", link: { href: "/fabrics", label: "Compare fabrics" } },
        { h: "Construction", p: "More panels, pockets, zips and trims mean more cutting and sewing." },
        { h: "Decoration", p: "Screen printing is affected by the number of colours, embroidery by the size and density of the stitching." },
        { h: "Quantity", p: `Setup work is shared across the run, so the number of pieces affects the unit price. Our minimum is ${f.moq} per style.` },
        { h: "Beyond the garment", p: "Allow for samples, labels, packing, shipping, and import duty and tax in your country.", link: { href: "/export-and-shipping", label: "Export and shipping" } },
        { h: "How do I get an accurate quote?", p: "Send the garment, fabric and GSM, quantity per size and colour, artwork, labels, packing and delivery city." },
      ],
    },
    {
      path: "/production-lead-time", label: "Production time", title: "How long does custom apparel production take?", updated: reviewed,
      description: `First sample in about ${f.sampleDays} days and bulk production in about ${f.leadWeeks} weeks after approval, plus transit time.`,
      heading: "Custom apparel production time",
      answer: `${timing} Transit time is extra.`,
      sections: [
        { h: "1. Brief and confirmation", p: "You send the tech pack or reference; we confirm fabric, fit and trims. The clearer the brief, the shorter this stage." },
        { h: "2. Sample", p: `About ${f.sampleDays} days after the tech pack is approved. Changes to the sample add time.` },
        { h: "3. Bulk production", p: `About ${f.leadWeeks} weeks after you approve the sample: cutting, sewing, decoration, checks and packing.` },
        { h: "4. Shipping and customs", p: "Depends on the destination and the shipping method agreed in your quote." },
        { h: "What causes delays?", p: "Late approvals, artwork or size changes after sampling, and fabrics or trims that have to be sourced specially." },
        { h: "When should I order?", p: "Count back from your launch date: transit, then bulk, then at least one sample round, with spare time for changes." },
      ],
    },
    {
      path: "/hoodie-fabrics", label: "Hoodie fabrics", title: "What fabrics are suitable for hoodies?", updated: reviewed,
      description: "French terry or brushed fleece for hoodies: how they differ, usual GSM, blends and which decoration suits them.",
      heading: "Best fabrics for custom hoodies",
      answer: "Use French terry for a three-season hoodie and brushed fleece for a warmer, heavier one. Most custom hoodies fall between 240 and 380 gsm.",
      sections: [
        { h: "French terry", p: "Smooth outside with loops inside. 100% cotton or an 80/20 blend, commonly 240 to 320 gsm." },
        { h: "Brushed fleece", p: "Brushed, warm inside face. Commonly 80% cotton and 20% polyester, 280 to 380 gsm. Ask for an anti-pill finish." },
        { h: "Which weight should I choose?", p: "Lower weights are easier to layer and wear in mild weather. Higher weights feel substantial and hold a boxy shape." },
        { h: "Which decoration works?", p: "Screen printing, embroidery and woven labels work well. Sublimation needs polyester, so it does not suit cotton hoodies." },
        { h: "How do I confirm the fabric?", p: "Ask for a swatch or check it on your sample; feel differs between fabrics of the same weight.", link: { href: "/products/hoodie", label: "Custom hoodie manufacturing" } },
      ],
    },
    {
      path: "/services", label: "Services", title: "Clothing manufacturing services",
      description: "Private label, embroidery, screen printing, sublimation and heat transfer on garments made to order in Sialkot, Pakistan.",
      heading: "What we do to your garment",
      answer: `We make the garment and finish it with your brand on it. ${start}`,
      sections: servicePages.map((p) => ({ h: p.label, p: p.description, link: { href: p.path, label: `About ${p.label.toLowerCase()}` } })),
    },
    {
      path: "/faq", label: "FAQ", title: "Clothing manufacturing FAQ",
      description: `Minimum order of ${f.moq} pieces per style, sample time, bulk time, tech packs, labels and how to get a quote from Musab Clothing.`,
      heading: "Questions buyers ask",
      answer: "Short answers on minimums, timing, what to send and how to get a quote.",
      sections: [
        // the home page answers that point at "the form above" or "the swatches above" do not belong here
        ...faqs({ minOrder: f.moq, sampleDays: f.sampleDays, leadWeeks: f.leadWeeks }).filter((x) => !x.a.includes(" above")).map((x) => ({ h: x.q, p: x.a })),
        { h: "Which decoration methods do you offer?", p: "Screen printing, embroidery, sublimation, heat transfer, woven and printed labels, and garment dye and wash." },
        { h: "How do I get a quote?", p: "Send the quote request form or email us with the garment, the number of pieces and your artwork. A person reads every request and replies by email." },
        { h: "Where do you export?", p: `${factory.exports.join(", ")}.` },
      ],
    },
    {
      path: "/tracksuits", label: "Tracksuits", title: "Tracksuit manufacturer",
      description: `Custom tracksuits made to order in Sialkot, Pakistan: track jacket and matching trousers or joggers with your logo. Minimum ${f.moq} pieces per style.`,
      heading: "Custom tracksuit manufacturer",
      quote: "/quote?product=Track%20jacket",
      answer: `A matching track jacket and trousers, cut in your colours and carrying your brand. ${start}`,
      sections: [
        { h: "Which jacket styles can I choose?", p: "Full zip, panelled, windbreaker or bomber style, with contrast trim.", link: { href: "/products/track-jacket", label: "See track jackets" } },
        { h: "Which trousers or joggers go with it?", p: "Tapered, open hem, cargo joggers or side stripe, with a drawcord waist.", link: { href: "/products/track-trousers", label: "See joggers and track trousers" } },
        { h: "What fabric are they made from?", p: "Poly tricot or French terry, usually 180 to 300 gsm." },
        { h: "How can my logo go on?", p: "Embroidery, heat transfer and woven labels." },
        { h: "What is the minimum order and timing?", p: `${f.moq} pieces per style. A first sample takes about ${f.sampleDays} days, and bulk production about ${f.leadWeeks} weeks after you approve it.` },
        { h: "What should I send for a quote?", p: "The jacket and trouser style, colours, number of sets, your logo and where it should sit. A photo of a reference tracksuit is enough to begin." },
      ],
    },
    {
      path: "/cut-and-sew", label: "Cut and sew", title: "Cut and sew clothing manufacturer",
      description: `Custom cut and sew garments made to your design in Sialkot, Pakistan. Sample first, then bulk. Minimum ${f.moq} pieces per style.`,
      heading: "Cut and sew manufacturing, made to your design",
      answer: `Cut and sew means the garment is cut from fabric and sewn to your pattern and measurements, not printed on a ready-made blank. ${start}`,
      sections: [
        { h: "What can you change?", p: "Fit, measurements, panels, fabric, colours, trims, labels and packing." },
        { h: "What do I need to send?", p: "A tech pack is best. A sketch, a reference garment or photos with measurements is enough to begin." },
        { h: "How does it work?", p: "We confirm fabric, fit and trims, then make a sample. Cutting the bulk order starts only after you approve it.", link: { href: "/process", label: "See the production process" } },
        { h: "Which garments and fabrics?", p: "T-shirts, hoodies, sweatshirts, polo shirts, denim, sportswear and uniforms, in knits from about 110 to 380 gsm and wovens such as twill and denim.", link: { href: "/fabrics", label: "Compare fabrics" } },
        { h: "What are the minimum and bulk times?", p: `${f.moq} pieces per style, with bulk production about ${f.leadWeeks} weeks after sample approval.` },
        { h: "Can I supply my own fabric?", p: "Ask us in your quote request and tell us what the fabric is and how much you have." },
        { h: "How is this different from private label?", p: "Cut and sew is how the garment is built. Private label is selling it under your own brand, with your labels and packing.", link: { href: "/private-label", label: "About private label" } },
      ],
    },
    {
      path: "/quality-control", label: "Quality control", title: "Clothing quality control",
      description: "How Musab Clothing checks garments in Sialkot: fabric, during sewing and before packing, measured against your approved sample.",
      heading: "How your order is checked",
      answer: "The sample you approve is the standard. Every bulk piece is measured against it.",
      sections: [
        { h: "Sample approval", p: `Nothing goes into bulk until you have approved a sample. A first sample takes about ${f.sampleDays} days.` },
        { h: "Fabric check", p: "The fabric is checked before it is cut." },
        { h: "Checks during sewing", p: "Garments are checked while they are being sewn, so a fault is found before the run is finished." },
        { h: "Checks before packing", p: "Finished pieces are checked before they are packed." },
        { h: "What helps us get it right?", p: "Send a size chart with measurements, colour references and the position and size of every logo." },
      ],
    },
    {
      path: "/export-and-shipping", label: "Export and shipping", title: "Clothing export and shipping from Pakistan",
      description: `Musab Clothing exports garments from Sialkot to ${factory.exports.join(", ")}. Shipping terms and cost are agreed in your quote.`,
      heading: "Export and shipping from Sialkot",
      answer: `We export to ${factory.exports.join(", ")}. Shipping terms and cost are agreed in writing before you order.`,
      sections: [
        { h: "When will my order be ready?", p: `Bulk production takes about ${f.leadWeeks} weeks after you approve the sample. Transit time is extra and depends on where you are and how it ships.` },
        { h: "What does shipping cost?", p: "It depends on the destination, weight and speed. Tell us your country and city in your request so we can include it in your quote." },
        { h: "Buying from the USA?", p: "Sizes, labels, duty and what to send for a quote are covered on a separate page.", link: { href: "/usa", label: "For US brands" } },
        { h: "Buying from Europe?", p: "Label rules, duty and what to send for a quote have their own page.", link: { href: "/europe", label: "For European brands" } },
        { h: "How is an order packed?", p: "To your carton and barcode specification." },
        { h: "Who pays import duty and tax?", p: "Rules differ by country. Agree who pays before ordering, and check the rates with your customs authority or broker." },
        { h: "What do you need from me?", p: "The delivery address, a contact name and phone number, and the date you need the goods.", link: { href: "/order-terms", label: "Minimum order and timing" } },
      ],
    },
    {
      path: "/usa", label: "USA buyers", title: "Clothing manufacturer for US brands",
      description: `Custom and private label clothing made in Sialkot, Pakistan for US brands. ${f.moq} pieces per style, sample before bulk.`,
      heading: "Custom clothing manufacturer for US brands",
      answer: `We make clothing in our own factory in Sialkot, Pakistan and export to the USA. ${start}`,
      quote: "/quote?country=United%20States",
      sections: [
        { h: "What can we make for your brand?", p: "T-shirts, hoodies, sweatshirts, polo shirts, denim, sportswear, team kit, tracksuits, uniforms and scrubs.", link: { href: "/products", label: "See all products" } },
        { h: "Do you sew to our own pattern?", p: "Yes. Fit, measurements, panels, fabric, trims and labels follow your brief, and you approve a sample before bulk.", link: { href: "/cut-and-sew", label: "About cut and sew" } },
        { h: "Can it carry our own label?", p: "Yes: woven or printed labels, your logo printed or embroidered, and packing to your carton and barcode specification.", link: { href: "/private-label", label: "About private label" } },
        { h: "How long does an order take?", p: `A first sample takes about ${f.sampleDays} days after the tech pack is approved, and bulk production about ${f.leadWeeks} weeks after you approve the sample. Transit time is extra.` },
        { h: "How do we work across time zones?", p: "Send your request by the form or email at any time. Sizes, colours and approvals are kept in writing, so nothing depends on a call." },
        { h: "Which sizes will you cut?", p: "Yours. Send a US size chart with measurements, and check them on the sample." },
        { h: "What should my labels say?", p: "US rules generally require fibre content, country of origin and the maker or importer on clothing labels. Check the current FTC rules and send us your label text." },
        { h: "What about shipping and duty?", p: "Shipping terms and cost are agreed in your quote. Duty on clothing depends on the garment and fabric, and US rates have been changing, so check the current rate before you order.", link: { href: "https://hts.usitc.gov/", label: "US Harmonized Tariff Schedule" } },
        { h: "What should I send for a quote?", p: "The garment, number of pieces, fabric, your artwork, a size chart and the delivery city.", link: { href: "/export-and-shipping", label: "Export and shipping" } },
      ],
    },
    {
      path: "/europe", label: "Europe buyers", title: "Clothing manufacturer for European brands",
      description: `Custom and private label clothing made in Sialkot, Pakistan for European brands. ${f.moq} pieces per style, sample before bulk.`,
      heading: "Custom clothing manufacturer for European brands",
      answer: `We make clothing in our own factory in Sialkot, Pakistan and export to Europe. ${start}`,
      quote: "/quote",
      sections: [
        { h: "What can we make for your brand?", p: "T-shirts, hoodies, sweatshirts, polo shirts, denim, sportswear, team kit, tracksuits, uniforms and scrubs.", link: { href: "/products", label: "See all products" } },
        { h: "Do you sew to our own pattern?", p: "Yes. Fit, measurements, panels, fabric, trims and labels follow your brief, and you approve a sample before bulk.", link: { href: "/cut-and-sew", label: "About cut and sew" } },
        { h: "Can it carry our own label?", p: "Yes: woven or printed labels, your logo printed or embroidered, and packing to your carton and barcode specification.", link: { href: "/private-label", label: "About private label" } },
        { h: "How long does an order take?", p: `A first sample takes about ${f.sampleDays} days after the tech pack is approved, and bulk production about ${f.leadWeeks} weeks after you approve the sample. Transit time is extra.` },
        { h: "How do we work across time zones?", p: "Send your request by the form or email at any time. Sizes, colours and approvals are kept in writing, so nothing depends on a call." },
        { h: "Which sizes will you cut?", p: "Yours. Send an EU or UK size chart with measurements, and check them on the sample." },
        { h: "What should my labels say?", p: "EU rules require the fibre composition on textile products, in the language of each country where you sell them. Check Regulation (EU) No 1007/2011, and the UK rules if you sell there, and send us your label text." },
        { h: "What about shipping and duty?", p: "Shipping terms and cost are agreed in your quote. Pakistan is in the EU's GSP+ scheme, which can lower import duty on clothing that meets its origin rules. Check the current rate for your garment before you order. The UK has its own rules.", link: { href: "https://trade.ec.europa.eu/access-to-markets/en/home", label: "EU Access2Markets tariff search" } },
        { h: "What should I send for a quote?", p: "The garment, number of pieces, fabric, your artwork, a size chart and the delivery city.", link: { href: "/export-and-shipping", label: "Export and shipping" } },
      ],
    },
    {
      path: "/minimum-order-quantity", label: "Minimum order guide", title: "What is MOQ in clothing manufacturing?",
      description: `MOQ is the smallest order a factory will make. Why it exists, how to plan around it, and ours: ${f.moq} pieces per style.`,
      heading: "Minimum order quantity (MOQ), explained",
      answer: `MOQ is the smallest number of pieces a factory will make in one order. Ours is ${f.moq} pieces per style.`,
      sections: [
        { h: "Why do factories set a minimum?", p: "Patterns, samples, machine setup, printing screens and fabric purchases take the same work for a small run as for a large one." },
        { h: "What counts as a style?", p: "Usually one garment design. Ask us how colours and sizes are counted for your order before you plan quantities." },
        { h: "How can I plan a first order?", p: "Start with fewer styles and colours, keep to the sizes that sell most, and use one logo method across the range." },
      ],
    },
    {
      path: "/start-a-clothing-brand", label: "Starting a brand", title: "Clothing manufacturer for startups",
      description: "The steps from idea to first bulk order: pick a few garments, prepare a brief, approve a sample and plan the timing.",
      heading: "Starting a clothing brand: from idea to first order",
      answer: "Begin small: a few garments, a clear brief and an approved sample before you spend on bulk.",
      sections: [
        { h: "1. Choose a few garments", p: "Two or three styles are easier to sell and to restock than a large first range.", link: { href: "/products", label: "See what we make" } },
        { h: "2. Write a brief", p: "Garment, fabric, colours, sizes, logo position, labels and packing. Photos of a garment you like help." },
        { h: "3. Approve a sample", p: `Check fit, fabric and print on a real piece. Our first sample takes about ${f.sampleDays} days.` },
        { h: "4. Order the bulk run", p: `Our minimum is ${f.moq} pieces per style and bulk takes about ${f.leadWeeks} weeks after approval.` },
        { h: "5. Plan the money and dates", p: "Allow for samples, the order, shipping and import charges, and order well before your launch date." },
      ],
    },
    {
      path: "/puff-printing", label: "Puff print guide", title: "What is puff printing on clothing?",
      description: "Puff print is a raised, soft print made with an ink that expands under heat. Where it works and what to check on a sample.",
      heading: "Puff printing, explained",
      answer: "Puff print uses an ink that expands when heated, leaving a raised, soft design on the fabric.",
      sections: [
        { h: "Where does it look best?", p: "Bold shapes and lettering on hoodies, sweatshirts and heavier t-shirts." },
        { h: "What does not suit it?", p: "Very fine lines, small text and gradients, because the ink spreads as it rises." },
        { h: "How is it different from embroidery?", p: "Embroidery is stitched with thread. Puff print is ink, so it feels smoother and softer.", link: { href: "/services/embroidery", label: "About embroidery" } },
        { h: "Can I order it?", p: "Ask in your quote request with your artwork. We will confirm whether it suits your garment, and you check it on the sample.", link: { href: "/services/screen-printing", label: "About screen printing" } },
      ],
    },
    {
      path: "/privacy", label: "Privacy policy", title: "Privacy policy", plain: true,
      description: "What Musab Clothing collects when you send an enquiry or visit this website, what it is used for and how to have it deleted.",
      heading: "Privacy policy",
      answer: `This website is run by ${GROUP_NAME}, Sialkot, Pakistan. ${updated}`,
      sections: [
        { h: "What we collect", p: "What you send us: name, company, email, phone, country, company website, the garment, quantity, target price, message and any files you attach, plus later emails and messages about your enquiry or order. With a quote request we also receive the page or campaign that first brought you here." },
        { h: "What we use it for", p: "To answer your enquiry, prepare quotes and samples, make and ship orders, and send follow-up emails about your request. Follow-up emails carry a link to stop them." },
        { h: "Cookies and browser storage", p: "Analytics and advertising tags load only if you press Accept. Your browser also stores your answer to that question, and for the current visit the link or site you arrived from. Your network address is used to stop abuse of our forms." },
        { h: "Who else handles it", p: "Companies that run our website, database, email and analytics, and software tools that help us draft replies. Some of them are outside your country. A courier receives what it needs to deliver your order." },
        { h: "How long we keep it, and your choices", p: `We keep enquiry and order records while we need them for your business with us. Email ${f.email} to see, correct or delete your details.` },
      ],
    },
    {
      path: "/terms", label: "Terms and conditions", title: "Terms and conditions", plain: true,
      description: "Terms for using the Musab Clothing website and sending an enquiry: quotes, samples, your artwork and our content.",
      heading: "Terms and conditions",
      answer: `These terms cover use of this website, run by ${GROUP_NAME}, Sialkot, Pakistan. ${updated}`,
      sections: [
        { h: "Information on this website", p: "Pictures, colours, fabric weights and times are a guide. What we will make for you is what we agree in writing and what you approve as a sample." },
        { h: "Enquiries and quotes", p: "Sending a request does not create an order. Price, quantity, delivery and payment terms apply only once both sides agree them in writing." },
        { h: "Your artwork and brand", p: "Send only designs, logos and names that you own or have permission to use. They stay yours, and we use them to quote, sample and make your order." },
        { h: "Our content", p: "Please do not copy the text, pictures or design of this website without asking." },
        { h: "Contact and changes", p: `We may update these terms; the date above shows the latest version. Questions go to ${f.email}.`, link: { href: "/order-terms", label: "Minimum order and timing" } },
      ],
    },
  ];
}
