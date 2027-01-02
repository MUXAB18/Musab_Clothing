// Services index, FAQ, tracksuits, cut and sew, quality, export, guides, privacy and terms. Figures come from Admin > Settings.
import { GROUP_NAME } from "@/config/businesses";
import { faqs, factory } from "@/config/site";
import type { Facts } from "@/lib/settings";
import { servicePages, type ServicePageContent } from "./services";

const updated = "Last updated 2 January 2027.";

export function infoPages(f: Facts): ServicePageContent[] {
  const start = `The minimum is ${f.moq} pieces per style, and a first sample takes about ${f.sampleDays} days after the tech pack is approved.`;
  return [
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
      heading: "Custom tracksuits, jacket and trousers",
      answer: `A matching track jacket and trousers, cut in your colours and carrying your brand. ${start}`,
      sections: [
        { h: "Which jacket styles can I choose?", p: "Full zip, panelled, windbreaker or bomber style, with contrast trim.", link: { href: "/products/track", label: "See track jackets" } },
        { h: "Which trousers or joggers go with it?", p: "Tapered, open hem, cargo joggers or side stripe, with a drawcord waist.", link: { href: "/products/trackpants", label: "See joggers and track trousers" } },
        { h: "What fabric are they made from?", p: "Poly tricot or French terry, usually 180 to 300 gsm." },
        { h: "How can my logo go on?", p: "Embroidery, heat transfer and woven labels." },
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
        { h: "How is an order packed?", p: "To your carton and barcode specification." },
        { h: "Who pays import duty and tax?", p: "Rules differ by country. Agree who pays before ordering, and check the rates with your customs authority or broker." },
        { h: "What do you need from me?", p: "The delivery address, a contact name and phone number, and the date you need the goods.", link: { href: "/order-terms", label: "Minimum order and timing" } },
      ],
    },
    {
      path: "/usa", label: "USA buyers", title: "Clothing manufacturer for USA brands",
      description: `Custom clothing made in Sialkot, Pakistan for brands in the USA. Minimum ${f.moq} pieces per style, sample first.`,
      heading: "Custom clothing for brands in the USA",
      answer: `We export to the USA from our factory in Sialkot. ${start}`,
      sections: [
        { h: "How do we work across time zones?", p: "Send your request by the form or email at any time. Sizes, colours and approvals are kept in writing, so nothing depends on a call." },
        { h: "Which sizes will you cut?", p: "Yours. Send a US size chart with measurements, and check them on the sample." },
        { h: "What should my labels say?", p: "US rules generally require fibre content, country of origin and the maker or importer on clothing labels. Check the current FTC rules and send us your label text." },
        { h: "What about shipping and duty?", p: "Shipping terms are agreed in your quote. Ask your customs broker for the duty rate on your garments.", link: { href: "/export-and-shipping", label: "Export and shipping" } },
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
      path: "/terms", label: "Website terms", title: "Website terms", plain: true,
      description: "Terms for using the Musab Clothing website and sending an enquiry: quotes, samples, your artwork and our content.",
      heading: "Website terms",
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
