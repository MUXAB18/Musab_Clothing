// The private label and printing pages. Each section heading is a question a buyer asks, answered directly.
import { site } from "@/config/site";

export type ServicePageContent = {
  path: string; label: string; title: string; description: string; heading: string; answer: string;
  sections: { h: string; p: string; link?: { href: string; label: string } }[];
  plain?: boolean; // legal pages: no quote banner
};

const start = `The minimum is ${site.minOrder} pieces per style, and a first sample takes about ${site.sampleDays} days after the brief is agreed.`;
const send = { h: "What should I send for a quote?", p: "The garment, the number of pieces, your artwork or logo, and where it should sit. A sketch or a photo of a reference garment is enough to begin." };

export const servicePages: ServicePageContent[] = [
  {
    path: "/private-label", label: "Private label", title: "Private label clothing manufacturer",
    description: "Private label and OEM clothing made in Sialkot, Pakistan: your design, your labels and your packing. Sample first, then the bulk run.",
    heading: "Clothing made under your own label",
    answer: `Private label means we make the garments and they carry your brand. You choose the design, fabric, labels and packing. ${start}`,
    sections: [
      { h: "What can carry my brand?", p: "Woven or printed neck, hem and care labels, and your logo printed or embroidered on the garment. Packing follows your carton and barcode specification." },
      { h: "How does an order work?", p: "Send a brief or tech pack. We confirm fabric, fit and trims, then make a sample for your approval. Cutting and sewing start only after you approve it." },
      { h: "Do I need my own design?", p: "A full tech pack helps but is not required. A sketch, a reference garment or photos with measurements is enough to begin." },
      send,
    ],
  },
  {
    path: "/services/embroidery", label: "Embroidery", title: "Custom embroidered clothing manufacturer",
    description: "Embroidery on polos, hoodies, uniforms and caps of fabric made to order in Sialkot, Pakistan: raised, hard-wearing logos. Sample before bulk.",
    heading: "Embroidery on custom garments",
    answer: `Embroidery stitches your logo straight into the fabric with thread. It looks raised and premium and lasts well. ${start}`,
    sections: [
      { h: "When is embroidery the right choice?", p: "For chest logos, names and badges on polos, hoodies, jackets and uniforms. Large, very detailed artwork usually works better printed." },
      { h: "Which fabrics suit it?", p: "Medium and heavy fabrics such as piqué, fleece, twill and denim hold stitching well. Thin stretch fabrics need care, so we check them on the sample." },
      send,
    ],
  },
  {
    path: "/services/screen-printing", label: "Screen printing", title: "Screen printed clothing manufacturer",
    description: "Screen printed t-shirts, hoodies and sweatshirts made to order in Sialkot, Pakistan: flat, durable ink for bold artwork. Sample before bulk.",
    heading: "Screen printing on custom garments",
    answer: `Screen printing pushes ink through a mesh screen onto the fabric. It is flat, durable and best for bold artwork in a few colours. ${start}`,
    sections: [
      { h: "When is screen printing the right choice?", p: "For t-shirts, hoodies and sweatshirts with solid shapes and lettering. Photographs and gradients are better done with heat transfer or sublimation." },
      { h: "Do more colours change the price?", p: "Usually, because each colour needs its own screen. Tell us the number of colours in your artwork when you ask for a quote." },
      send,
    ],
  },
  {
    path: "/services/sublimation", label: "Sublimation", title: "Sublimation sportswear manufacturer",
    description: "Full-colour sublimated jerseys and teamwear made to order in Sialkot, Pakistan. The dye bonds with polyester, so prints add no feel.",
    heading: "Sublimation for sportswear and teamwear",
    answer: `Sublimation turns dye into the polyester fibre itself, so full-colour artwork adds no weight or feel. ${start}`,
    sections: [
      { h: "Which garments can be sublimated?", p: "Polyester garments such as jerseys, team shirts and sports shorts. It does not work on cotton." },
      { h: "Can each player have a name and number?", p: "Yes. Names and numbers can differ from piece to piece. Send us the list with your order." },
      send,
    ],
  },
  {
    path: "/services/heat-transfer", label: "Heat transfer", title: "Heat transfer printed clothing manufacturer",
    description: "Heat transfer printing on custom garments made in Sialkot, Pakistan: fine detail, gradients and photo artwork. Sample before bulk.",
    heading: "Heat transfer on custom garments",
    answer: `Heat transfer presses a printed film onto the garment with heat. It handles fine detail, gradients and photo artwork. ${start}`,
    sections: [
      { h: "When is heat transfer the right choice?", p: "For detailed or multi-colour artwork, and for names and numbers on activewear and team kit." },
      { h: "How is it different from screen printing?", p: "Screen printing lays ink through a screen and suits bold artwork in a few colours. A transfer is printed first and then pressed on, so detail is easier." },
      send,
    ],
  },
];

export const servicePage = (path: string) => servicePages.find((p) => p.path === path);
