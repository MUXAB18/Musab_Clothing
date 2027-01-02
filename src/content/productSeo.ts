// Search wording and buyer information for each garment and range page. One primary keyword per page, so pages do not compete.
// Only facts already held by the site: nothing about prices, certificates or stock.

export type ProductSeo = {
  keyword: string;
  title: string; // without the brand ending
  description: string; // the minimum order is added after it
  h1: string;
  h2: string;
  intro: string;
  custom: string[];
  fabrics: string[]; // ids in the fabric library
  sample: string; // what to look at on the sample
  faqs: [q: string, a: string][];
  send: string;
  links: [href: string, label: string][];
};

export const productSeo: Record<string, ProductSeo> = {
  tee: {
    keyword: "custom t-shirt manufacturer",
    title: "Custom T-shirt manufacturer",
    description: "Custom t-shirts made in Sialkot, Pakistan: regular, boxy or oversized fit, printed or embroidered with your labels.",
    h1: "Custom T-shirt manufacturer",
    h2: "T-shirts cut and sewn to your specification",
    intro: "We make t-shirts for clothing brands, wholesalers, retailers and company buyers. The shirt is cut from fabric to your measurements, so the neckline, length and sleeve are yours rather than a ready-made blank.",
    custom: ["Regular, boxy or oversized fit", "Crew neck or V neck; long sleeve, raglan and pocket styles", "Screen printing, embroidery or heat transfer", "Woven or printed neck, hem and care labels", "Colours dyed to your reference", "Packing to your carton and barcode specification"],
    fabrics: ["jersey", "slub", "interlock", "cvc"],
    sample: "Check the fit, neck rib, fabric weight and print position.",
    faqs: [
      ["Which GSM should I choose for a T-shirt?", "Lighter jersey suits summer and promotional shirts; heavier jersey suits oversized and premium retail styles. Tell us how the shirt should feel and approve it on the sample."],
      ["Can I get more than one size in an order?", "Yes. Send your size chart and the quantity you need in each size with your quote request."],
      ["Which print method suits my artwork?", "Screen printing suits bold artwork in a few colours. Heat transfer suits fine detail and gradients."],
    ],
    send: "Fit, neck style, fabric weight, colours, artwork, size chart and quantity per size.",
    links: [["/services/screen-printing", "Screen printing"], ["/services/embroidery", "Embroidery"], ["/private-label", "Private label"], ["/products/polo-shirt", "Polo shirts"]],
  },
  polo: {
    keyword: "custom polo shirt manufacturer",
    title: "Custom polo shirt manufacturer",
    description: "Custom polo shirts made in Sialkot, Pakistan in cotton piqué or interlock: your collar tipping, logo and labels.",
    h1: "Custom polo shirt manufacturer",
    h2: "Polo shirts for teams, staff and retail ranges",
    intro: "Polo shirts for brands, retailers, wholesalers and procurement teams ordering staff wear. Collar, placket, cuffs and colours are set to your brief.",
    custom: ["Ribbed collar and cuffs, with or without contrast tipping", "Two or three button placket, or a zip", "Short sleeve, long sleeve and pocket styles", "Embroidered, screen printed or woven-label branding", "Colours dyed to your reference"],
    fabrics: ["pique", "interlock"],
    sample: "Check how the collar sits, the placket, the tipping colours and the logo stitching.",
    faqs: [
      ["Piqué or interlock: what is the difference?", "Piqué has a textured honeycomb surface that holds its shape. Interlock is a smooth double knit with a denser hand."],
      ["Can the logo be embroidered on the chest?", "Yes. Embroidery is the usual choice for polo chest logos, and you approve it on the sample."],
      ["Can you match our company colours?", "Send your colour references. You check the colour on the sample before bulk production."],
    ],
    send: "Colour and tipping, logo file and position, sleeve length, size chart and quantity per size.",
    links: [["/services/embroidery", "Embroidery"], ["/products/category/uniforms", "Uniforms and workwear"], ["/products/t-shirt", "T-shirts"]],
  },
  hoodie: {
    keyword: "hoodie manufacturer",
    title: "Hoodie manufacturer",
    description: "Custom hoodies made in Sialkot, Pakistan in French terry or brushed fleece: pullover or zip, printed or embroidered.",
    h1: "Custom hoodie manufacturer",
    h2: "Heavyweight and midweight hoodies for brands",
    intro: "Hoodies for streetwear brands, retailers, wholesalers, clubs and company merchandise, cut to your block with the fabric weight you choose.",
    custom: ["Pullover, zip-up, quarter zip, sleeveless or raglan", "Regular or oversized, drop-shoulder fit", "Lined hood and kangaroo pocket", "Screen printing, embroidery, garment dye and wash", "Woven labels and custom packing"],
    fabrics: ["terry", "fleece"],
    sample: "Check the fabric weight, hood shape, rib recovery and decoration size.",
    faqs: [
      ["French terry or brushed fleece?", "French terry has a looped inside and suits three seasons. Brushed fleece is warmer and denser, for winter weights."],
      ["Can you make oversized hoodies?", "Yes. Send a size chart or a reference garment so the drop shoulder and body width match your fit."],
      ["Can a print and embroidery go on the same hoodie?", "Yes, ask for both in your request and say where each one sits. Both are checked on the sample."],
    ],
    send: "Style, fabric and GSM, colours, artwork with placements, size chart and quantity.",
    links: [["/products/sweatshirt", "Sweatshirts"], ["/services/screen-printing", "Screen printing"], ["/services/embroidery", "Embroidery"], ["/private-label", "Private label"]],
  },
  sweatshirt: {
    keyword: "custom sweatshirt manufacturer",
    title: "Custom sweatshirt manufacturer",
    description: "Custom crew neck sweatshirts made in Sialkot, Pakistan in loopback French terry or brushed fleece, with your branding.",
    h1: "Custom sweatshirt manufacturer",
    h2: "Crew neck sweatshirts made to your fit",
    intro: "Sweatshirts for brand collections, retail and wholesale ranges and staff merchandise. The clean front takes large prints and neat embroidery well.",
    custom: ["Crew neck, quarter zip or raglan sleeve", "Regular or oversized fit", "Ribbed neck, cuffs and hem", "Screen printing, embroidery, garment dye and wash", "Woven and printed labels"],
    fabrics: ["terry", "fleece"],
    sample: "Check the neck rib, cuffs, body length and the hand-feel after any wash.",
    faqs: [
      ["Can sweatshirts be garment dyed or washed?", "Yes. Garment dye and wash are offered and give a softer, lived-in look. Approve the shade on the sample."],
      ["Can I order matching joggers?", "Yes. Joggers and track trousers are made too; ask for the same colour reference on both."],
      ["What size of print can go on the front?", "Send your artwork and the printed width you want. We confirm it on the sample."],
    ],
    send: "Neck style, fit, fabric and GSM, colours, artwork and quantity per size.",
    links: [["/products/hoodie", "Hoodies"], ["/products/track-trousers", "Joggers"], ["/services/screen-printing", "Screen printing"]],
  },
  denim: {
    keyword: "custom denim jacket manufacturer",
    title: "Custom denim jacket manufacturer",
    description: "Custom denim jackets made in Sialkot, Pakistan: trucker, overshirt and vest cuts, washed to your reference.",
    h1: "Custom denim jacket manufacturer",
    h2: "Denim jackets with your wash, hardware and labels",
    intro: "Denim jackets for fashion brands, boutiques and wholesalers. Send a reference jacket or drawing and we work from its cut, wash and trims.",
    custom: ["Classic trucker, oversized, overshirt or sleeveless vest", "Wash and fade to your reference", "Buttons and hardware to your reference", "Embroidery and woven labels"],
    fabrics: ["denim"],
    sample: "Check the wash shade, hardware, seam stitching and pocket placement.",
    faqs: [
      ["Will every jacket in a run look the same?", "The wash is set after sewing and checked against your approved sample. Small variation is natural in washed denim."],
      ["Can you add a back embroidery?", "Yes. Send the artwork and its finished width."],
      ["Which denim weight is usual for jackets?", "Jackets are normally made in the middle and heavier weights; lighter denim suits overshirts."],
    ],
    send: "A reference jacket or drawing, wash photo, trims, size chart and quantity.",
    links: [["/services/embroidery", "Embroidery"], ["/cut-and-sew", "Cut and sew"]],
  },
  blazer: {
    keyword: "custom corporate blazer manufacturer",
    title: "Custom corporate blazer manufacturer",
    description: "Custom blazers for front-of-house and corporate uniforms, made in Sialkot, Pakistan to your cloth specification.",
    h1: "Custom corporate blazer manufacturer",
    h2: "Blazers for reception, hospitality and office uniforms",
    intro: "Blazers for procurement teams, uniform suppliers, schools and hospitality businesses that need one consistent look across staff.",
    custom: ["Single breasted, double breasted, or a matching waistcoat", "Cloth made to your specification", "Embroidered chest badge", "Woven labels"],
    fabrics: [],
    sample: "Check the cloth, lapel, button position, sleeve length and badge.",
    faqs: [
      ["Which cloth is used?", "A suiting blend made to your cloth specification. Send the composition and weight you need, or a swatch."],
      ["Can you work from staff measurements?", "Send a size chart or the measurements you have, and say how many pieces you need in each size."],
      ["Can later orders match the first?", "Reorders are cut to the approved sample. Ask for the same cloth reference when you reorder."],
    ],
    send: "Cloth specification or swatch, colour, badge artwork, sizes and quantities, and your delivery date.",
    links: [["/products/category/uniforms", "Uniforms and workwear"], ["/services/embroidery", "Embroidery"]],
  },
  scrubs: {
    keyword: "medical scrubs manufacturer",
    title: "Medical scrubs manufacturer",
    description: "Custom medical scrubs made in Sialkot, Pakistan: tops and trousers in matching dye lots with embroidered logos.",
    h1: "Custom medical scrubs manufacturer",
    h2: "Scrub sets for clinics, hospitals and uniform suppliers",
    intro: "Scrub tops, trousers and lab coats for healthcare procurement teams, medical uniform retailers and distributors, made in your colour across the whole set.",
    custom: ["V neck or zip neck tops, scrub trousers and lab coats", "Chest pocket, drawcord waist and side pockets", "Colour to your reference, tops and trousers in matching dye lots", "Embroidered logos and names", "Woven and printed care labels"],
    fabrics: ["twill"],
    sample: "Check comfort and fit, pocket placement, colour and how the fabric behaves after your own laundry test.",
    faqs: [
      ["Are the scrubs certified or antimicrobial?", "We do not claim a medical certification or antimicrobial finish. If your buyer needs a particular standard, state it in your request and we will tell you plainly whether we can meet it."],
      ["Can each department have its own colour?", "List the colours and quantities per department in your request, and we confirm how the minimum order applies to them."],
      ["How should we test durability?", "Wash the sample the way your laundry will, before you approve bulk production."],
    ],
    send: "Garment types, colours, fabric preference, logo, size breakdown and any standard you must meet.",
    links: [["/products/category/uniforms", "Uniforms and workwear"], ["/services/embroidery", "Embroidery"], ["/quality-control", "Quality control"]],
  },
  industrial: {
    keyword: "workwear manufacturer",
    title: "Workwear manufacturer",
    description: "Custom workwear made in Sialkot, Pakistan: work jackets, coveralls, cargo trousers and vests with reflective tape.",
    h1: "Custom workwear manufacturer",
    h2: "Work jackets, coveralls and site clothing",
    intro: "Workwear for contractors, industrial buyers, uniform suppliers and distributors. Pockets, tape and fabric are specified for the job your crew does.",
    custom: ["Work jacket, hi-vis vest, coverall or cargo trousers", "Reflective tape, chest and hip pockets, zip front", "Twill, canvas or ripstop", "Embroidery, heat transfer and woven labels"],
    fabrics: ["twill", "canvas", "ripstop"],
    sample: "Check pocket positions, tape placement, seam strength and room for layers.",
    faqs: [
      ["Is the hi-vis clothing certified to a safety standard?", "We do not claim certification. If your site requires a named standard, tell us before ordering and confirm testing with an accredited laboratory."],
      ["Which fabric is hardest wearing?", "Canvas is the heaviest; twill is the usual all-round choice; ripstop is lighter and stops small tears from spreading."],
      ["Can names or department titles be added?", "Yes, by embroidery or heat transfer. Send the list with your order."],
    ],
    send: "Garments, working conditions, fabric, colours, tape and pocket needs, logo, sizes and quantities.",
    links: [["/products/category/uniforms", "Uniforms and workwear"], ["/services/embroidery", "Embroidery"], ["/quality-control", "Quality control"]],
  },
  jersey: {
    keyword: "custom sports jersey manufacturer",
    title: "Custom sports jersey manufacturer",
    description: "Custom sublimated sports jerseys made in Sialkot, Pakistan in polyester mesh, with individual names and numbers.",
    h1: "Custom sports jersey manufacturer",
    h2: "Football, basketball, cricket and training jerseys",
    intro: "Jerseys for clubs, schools, leagues, teamwear brands and sports retailers, printed in your colours with names and numbers.",
    custom: ["Football, basketball, cricket and raglan training cuts", "Full-colour sublimation", "Different name and number on each piece", "Side panels and contrast piping", "Woven labels"],
    fabrics: ["poly", "poly-interlock"],
    sample: "Check colour, number size, panel alignment and fit during movement.",
    faqs: [
      ["Will the print crack or peel?", "Sublimated artwork is part of the polyester fibre, so there is no film on top to crack or peel."],
      ["Can jerseys be made in cotton?", "Sublimation needs polyester. For cotton shirts, choose screen printing or heat transfer on a t-shirt."],
      ["What do you need for names and numbers?", "A list with each name, number and size, sent with the order."],
    ],
    send: "Sport, cut, kit colours, artwork or mock-up, name and number list and sizes.",
    links: [["/services/sublimation", "Sublimation"], ["/products/team-shirt", "Team shirts"], ["/products/sports-shorts", "Sports shorts"]],
  },
  team: {
    keyword: "custom teamwear manufacturer",
    title: "Custom teamwear manufacturer",
    description: "Custom teamwear made in Sialkot, Pakistan: training shirts, team polos, bibs and warm-up tops in your club colours.",
    h1: "Custom teamwear manufacturer",
    h2: "Training kit for clubs, schools and squads",
    intro: "Training shirts and squad clothing for clubs, academies, schools and teamwear suppliers who reorder in the same colours.",
    custom: ["Training shirt, team polo, bib or warm-up top", "Body and trim colours chosen separately", "Sublimation, heat transfer or screen printing", "Names, numbers and sponsor logos"],
    fabrics: ["poly", "poly-interlock"],
    sample: "Check both kit colours, sponsor placement and sizing across ages.",
    faqs: [
      ["Can we order youth and adult sizes together?", "Send both size charts and the quantity in each size with your request."],
      ["Can sponsor logos be added?", "Yes. Send each logo file with its position and width."],
      ["What if we need more shirts later?", "Reorders are cut to the approved sample. Send the quantity you need and we will quote it."],
    ],
    send: "Colours, garments, crest and sponsor files, names and numbers, and the date the season starts.",
    links: [["/products/sports-jersey", "Sports jerseys"], ["/tracksuits", "Tracksuits"], ["/services/sublimation", "Sublimation"]],
  },
  active: {
    keyword: "activewear manufacturer",
    title: "Activewear manufacturer",
    description: "Custom activewear tops made in Sialkot, Pakistan: fitted tees, tanks, base layers and quarter zips in performance knit.",
    h1: "Custom activewear manufacturer",
    h2: "Training tops for fitness and activewear brands",
    intro: "Activewear tops for gym and fitness brands, online retailers and studios selling their own label.",
    custom: ["Fitted training top, tank, base layer or quarter zip", "Raglan sleeve and athletic fit", "Heat transfer or screen printing", "Woven or printed labels"],
    fabrics: ["poly-interlock", "nylon", "stretch-jersey"],
    sample: "Check stretch and recovery, seam comfort and transparency when stretched.",
    faqs: [
      ["Which fabric suits compression or close-fit tops?", "Nylon with elastane gives dense four-way stretch. Cotton with elastane feels softer for casual training."],
      ["Is the fabric moisture-wicking?", "Performance polyester dries quickly. Ask for the fabric details and test the sample in use."],
      ["Can branding be printed instead of sewn labels?", "Yes, printed neck labels avoid a tag against the skin."],
    ],
    send: "Styles, intended activity, fabric preference, colours, logo, size chart and quantity.",
    links: [["/products/category/sportswear", "Sportswear"], ["/products/sports-shorts", "Sports shorts"], ["/services/sublimation", "Sublimation printing"], ["/private-label", "Private label"]],
  },
  track: {
    keyword: "custom track jacket manufacturer",
    title: "Custom track jacket manufacturer",
    description: "Custom track jackets made in Sialkot, Pakistan in tricot or French terry: full zip, panelled, windbreaker or bomber.",
    h1: "Custom track jacket manufacturer",
    h2: "Zip-through jackets to pair with your trousers",
    intro: "Track jackets for sports brands, clubs, schools and retailers, on their own or as half of a tracksuit.",
    custom: ["Full zip, panelled, windbreaker or bomber style", "Body and trim colours chosen separately", "Ribbed cuffs and hem", "Embroidery, heat transfer and woven labels"],
    fabrics: ["poly-interlock", "terry", "taffeta"],
    sample: "Check zip quality, collar height, panel colours and logo position.",
    faqs: [
      ["Can you make a matching set?", "Yes. Order the jacket with track trousers in the same colour references; see our tracksuits page."],
      ["Which fabric is best for a windbreaker?", "Taffeta is thin and blocks wind. Tricot and French terry are softer, warmer choices."],
      ["Can the crest be embroidered?", "Yes. Send the crest file and the size you want."],
    ],
    send: "Style, fabric, body and trim colours, logo, size chart and quantity.",
    links: [["/tracksuits", "Tracksuits"], ["/products/track-trousers", "Track trousers"], ["/services/embroidery", "Embroidery"]],
  },
  trackpants: {
    keyword: "custom jogger manufacturer",
    title: "Custom jogger and track trouser manufacturer",
    description: "Custom joggers and track trousers made in Sialkot, Pakistan: tapered, open hem, cargo or side stripe.",
    h1: "Custom jogger and track trouser manufacturer",
    h2: "Joggers for streetwear ranges and team kit",
    intro: "Joggers and track trousers for brands, retailers, wholesalers and clubs, cut to your leg shape.",
    custom: ["Tapered, open hem, cargo or side stripe", "Drawcord waist and zip pockets", "Cuffed or open hem", "Embroidery, heat transfer and woven labels"],
    fabrics: ["terry", "poly-interlock"],
    sample: "Check the rise, leg taper, waistband comfort and pocket zips.",
    faqs: [
      ["French terry or tricot for joggers?", "French terry suits casual and streetwear joggers. Tricot is smoother and suits sports kit."],
      ["Can you match a hoodie colour?", "Give the same colour reference for both garments and approve the samples together."],
      ["Can the leg length differ by size?", "It follows your size chart, so include the inside leg for each size."],
    ],
    send: "Style, fabric, colours, logo position, size chart with inside leg and quantity.",
    links: [["/tracksuits", "Tracksuits"], ["/products/track-jacket", "Track jackets"], ["/products/hoodie", "Hoodies"], ["/services/embroidery", "Embroidery"]],
  },
  shorts: {
    keyword: "custom sports shorts manufacturer",
    title: "Custom sports shorts manufacturer",
    description: "Custom sports shorts made in Sialkot, Pakistan: training, football, cargo and fleece styles in your colours.",
    h1: "Custom sports shorts manufacturer",
    h2: "Training and match shorts for teams and brands",
    intro: "Shorts for sports brands, clubs, schools and retailers, made to match your jerseys or sold on their own.",
    custom: ["Training, football, cargo or fleece shorts", "Drawcord waist and side-seam pockets", "With or without inner lining", "Sublimation, heat transfer or screen printing"],
    fabrics: ["poly", "poly-interlock"],
    sample: "Check length, waistband hold, lining and how the colour matches the jersey.",
    faqs: [
      ["Can shorts match our jerseys?", "Yes. Order them with the jerseys and give one set of colour references."],
      ["Can numbers go on the shorts?", "Yes, by sublimation or heat transfer. Mark the leg and size on your artwork."],
      ["Do you make fleece shorts?", "Yes, a soft knit style with a ribbed hem is one of the shorts we make."],
    ],
    send: "Style, colours, lining, pockets, logo or numbers, sizes and quantity.",
    links: [["/products/sports-jersey", "Sports jerseys"], ["/products/team-shirt", "Team shirts"], ["/services/sublimation", "Sublimation"]],
  },
};

export type CategorySeo = {
  keyword: string; title: string; description: string; h1: string;
  sections: [h: string, p: string][];
  links: [href: string, label: string][];
};

export const categorySeo: Record<string, CategorySeo> = {
  streetwear: {
    keyword: "streetwear manufacturer Pakistan",
    title: "Streetwear manufacturer in Pakistan",
    description: "Streetwear made in Sialkot, Pakistan: t-shirts, polos, hoodies, sweatshirts and denim jackets with your branding.",
    h1: "Streetwear manufacturer",
    sections: [
      ["A streetwear range from one factory", "Brands and wholesalers can order t-shirts, hoodies, sweatshirts, polo shirts and denim jackets to their own fits, with one set of colour references."],
      ["Fits, washes and decoration", "Oversized and boxy fits, drop shoulders, garment dye and wash, screen printing, embroidery and woven labels."],
    ],
    links: [["/products/t-shirt", "T-shirts"], ["/products/hoodie", "Hoodies"], ["/products/sweatshirt", "Sweatshirts"], ["/private-label", "Private label"]],
  },
  uniforms: {
    keyword: "corporate uniform manufacturer",
    title: "Corporate uniform manufacturer",
    description: "Corporate, medical and industrial uniforms made in Sialkot, Pakistan: blazers, scrubs and workwear with your logo.",
    h1: "Corporate uniform manufacturer",
    sections: [
      ["Uniforms for company, healthcare and site teams", "Procurement teams and uniform suppliers can order blazers, polo shirts, medical scrubs and workwear, each made to an approved sample."],
      ["Keeping reorders consistent", "Later runs are cut to the sample you approved. Keep your colour and cloth references and quote them when you reorder."],
      ["What to send for a tender or quote", "Garment list, quantity per size, fabric requirements, logo files, required standards and delivery date."],
    ],
    links: [["/products/blazer", "Corporate blazers"], ["/products/polo-shirt", "Polo shirts"], ["/products/scrubs", "Medical scrubs"], ["/products/work-jacket", "Workwear"]],
  },
  sportswear: {
    keyword: "sportswear manufacturer",
    title: "Sportswear manufacturer",
    description: "Custom sportswear made in Sialkot, Pakistan: jerseys, teamwear, activewear, tracksuits and shorts.",
    h1: "Custom sportswear manufacturer",
    sections: [
      ["Kit and activewear in one order", "Clubs, schools and sports brands can order jerseys, team shirts, activewear tops, track jackets, trousers and shorts."],
      ["Fabrics and printing", "Performance polyester and stretch knits, finished with sublimation, heat transfer or screen printing."],
    ],
    links: [["/products/sports-jersey", "Sports jerseys"], ["/products/team-shirt", "Teamwear"], ["/tracksuits", "Tracksuits"], ["/services/sublimation", "Sublimation"]],
  },
};
