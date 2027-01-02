// Services index, FAQ, tracksuits, privacy and terms. Figures come from Admin > Settings.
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
