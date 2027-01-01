export type Level = "best" | "good" | "no";
export type FabricDetail = {
  feel: string; // one line on the hand-feel
  made: string; // composition and construction
  best: string[]; // garments
  breath: number; warmth: number; stretch: number; structure: number; // 1 to 5, typical
  deco: Record<"screen" | "embroidery" | "sublimation" | "labels" | "transfer" | "wash", Level>;
  care: string;
};

/** Ratings are typical values for the fabric family. Exact figures depend on yarn, knit and finish. */
export const fabricDetails: Record<string, FabricDetail> = {
  jersey: { feel: "Smooth, light and soft against the skin.", made: "Single-knit cotton, combed or ring-spun yarn.", best: ["T-shirts", "Long sleeves", "Basics"], breath: 4, warmth: 2, stretch: 3, structure: 2, deco: { screen: "best", embroidery: "good", sublimation: "no", labels: "best", transfer: "best", wash: "best" }, care: "Pre-shrunk on request. Garment dye gives a soft, lived-in colour." },
  pique: { feel: "Textured, airy and holds its shape.", made: "Cotton knit with a raised honeycomb surface.", best: ["Polos", "Uniform shirts"], breath: 4, warmth: 2, stretch: 2, structure: 3, deco: { screen: "good", embroidery: "best", sublimation: "no", labels: "best", transfer: "good", wash: "best" }, care: "Wears well through repeated industrial washing." },
  terry: { feel: "Smooth outside, soft looped pile inside.", made: "Cotton knit with loops on the inside face.", best: ["Hoodies", "Sweatshirts", "Joggers"], breath: 3, warmth: 3, stretch: 2, structure: 3, deco: { screen: "best", embroidery: "best", sublimation: "no", labels: "best", transfer: "good", wash: "best" }, care: "Loop back stays soft after wash. Mid-weight for three seasons." },
  fleece: { feel: "Dense, brushed and warm.", made: "Cotton or blend knit with a brushed inner face.", best: ["Heavy hoodies", "Winter sweatshirts"], breath: 2, warmth: 5, stretch: 2, structure: 3, deco: { screen: "best", embroidery: "best", sublimation: "no", labels: "best", transfer: "good", wash: "best" }, care: "The brushed face can pill if not finished well. We anti-pill on request." },
  rib: { feel: "Stretchy, close and springy.", made: "Knit with vertical ribs that pull back after stretching.", best: ["Cuffs", "Collars", "Fitted tops"], breath: 3, warmth: 2, stretch: 5, structure: 1, deco: { screen: "good", embroidery: "good", sublimation: "no", labels: "best", transfer: "good", wash: "good" }, care: "Chosen for recovery: it keeps its shape after repeated wear." },
  poly: { feel: "Light, cool and quick to dry.", made: "Polyester knit with an open mesh structure.", best: ["Jerseys", "Team wear", "Shorts", "Activewear"], breath: 5, warmth: 1, stretch: 4, structure: 1, deco: { screen: "good", embroidery: "no", sublimation: "best", labels: "good", transfer: "best", wash: "no" }, care: "Moisture-wicking. Sublimation bonds with the fibres, so artwork never cracks or peels." },
  twill: { feel: "Firm, flat and hard wearing.", made: "Woven cotton with a diagonal rib.", best: ["Workwear", "Uniforms", "Scrubs"], breath: 3, warmth: 3, stretch: 1, structure: 5, deco: { screen: "best", embroidery: "best", sublimation: "no", labels: "best", transfer: "good", wash: "best" }, care: "Strong colour retention, which suits colour-matched reorders." },
  denim: { feel: "Heavy, rugged and softens with wear.", made: "Woven cotton twill, indigo warp and pale weft.", best: ["Jackets", "Workwear", "Jeans"], breath: 2, warmth: 4, stretch: 1, structure: 5, deco: { screen: "good", embroidery: "best", sublimation: "no", labels: "best", transfer: "good", wash: "best" }, care: "Wash and fade are set after sewing, so every piece in a run matches." },
  ripstop: { feel: "Light, crisp and tear resistant.", made: "Poly-cotton woven with a reinforcing grid.", best: ["Uniforms", "Outerwear", "Light jackets"], breath: 3, warmth: 2, stretch: 1, structure: 4, deco: { screen: "good", embroidery: "good", sublimation: "no", labels: "best", transfer: "good", wash: "no" }, care: "The grid stops small tears from spreading." },
};

export type Fibre = "Cotton" | "Polyester" | "Blends" | "Stretch";
export type LibraryFabric = { id: string; name: string; fibre: Fibre; content: string; gsm: number[]; feel: string; use: string };

/** The fabric library: pictures live at /fabrics/photo/<id>.webp. Weights and blends are common options, confirmed with a swatch. */
export const library: LibraryFabric[] = [
  { id: "jersey", name: "Cotton single jersey", fibre: "Cotton", content: "100% combed cotton", gsm: [140, 160, 180, 200, 220, 240], feel: "Smooth, light and soft.", use: "T-shirts, long sleeves, basics" },
  { id: "slub", name: "Slub jersey", fibre: "Cotton", content: "100% cotton slub yarn", gsm: [130, 150, 170, 190], feel: "Textured streaks with a relaxed look.", use: "Fashion tees, summer tops" },
  { id: "interlock", name: "Cotton interlock", fibre: "Cotton", content: "100% cotton, double knit", gsm: [200, 220, 240, 280], feel: "Thick, stable and smooth on both faces.", use: "Premium tees, babywear, polos" },
  { id: "pique", name: "Cotton piqué", fibre: "Cotton", content: "100% cotton or 60/40 blend", gsm: [180, 200, 220, 240], feel: "Honeycomb texture that holds its shape.", use: "Polos, uniform shirts" },
  { id: "rib", name: "Rib knit", fibre: "Cotton", content: "Cotton, 5% elastane optional", gsm: [200, 220, 260, 280], feel: "Stretchy ribs that spring back.", use: "Collars, cuffs, fitted tops" },
  { id: "waffle", name: "Waffle knit", fibre: "Cotton", content: "100% cotton or cotton-poly", gsm: [200, 240, 280, 320], feel: "Deep square texture that traps warmth.", use: "Henleys, loungewear, layers" },
  { id: "terry", name: "French terry", fibre: "Cotton", content: "100% cotton or 80/20 blend", gsm: [240, 280, 300, 320], feel: "Smooth outside, looped inside.", use: "Hoodies, sweatshirts, joggers" },
  { id: "fleece", name: "Brushed fleece", fibre: "Blends", content: "80% cotton, 20% polyester", gsm: [280, 320, 350, 380], feel: "Dense, brushed and warm.", use: "Winter hoodies and sweatshirts" },
  { id: "cvc", name: "CVC melange jersey", fibre: "Blends", content: "60% cotton, 40% polyester", gsm: [150, 165, 180, 200], feel: "Soft marl that resists creases.", use: "Team tees, workwear tees" },
  { id: "twill", name: "Cotton twill", fibre: "Cotton", content: "100% cotton or 65/35 poly-cotton", gsm: [200, 240, 270, 300], feel: "Firm diagonal weave, hard wearing.", use: "Workwear, uniforms, chinos" },
  { id: "canvas", name: "Cotton canvas", fibre: "Cotton", content: "100% cotton", gsm: [280, 340, 400, 450], feel: "Heavy and stiff, built to last.", use: "Work jackets, aprons, bags" },
  { id: "denim", name: "Cotton denim", fibre: "Cotton", content: "100% cotton, stretch optional", gsm: [280, 320, 350, 380], feel: "Rugged and softens with wear.", use: "Jackets, jeans, workwear" },
  { id: "oxford", name: "Oxford shirting", fibre: "Cotton", content: "100% cotton or poly-cotton", gsm: [120, 140, 160], feel: "Two-tone basket weave, smart and easy.", use: "Office and uniform shirts" },
  { id: "poplin", name: "Cotton poplin", fibre: "Cotton", content: "100% cotton or 65/35 poly-cotton", gsm: [100, 115, 130], feel: "Fine, crisp and smooth.", use: "Shirts, scrubs, linings" },
  { id: "corduroy", name: "Corduroy", fibre: "Cotton", content: "98% cotton, 2% elastane", gsm: [220, 260, 300, 340], feel: "Soft raised cords.", use: "Overshirts, jackets, trousers" },
  { id: "flannel", name: "Brushed flannel", fibre: "Cotton", content: "100% cotton or blend", gsm: [140, 170, 200], feel: "Warm napped surface.", use: "Check shirts, sleepwear" },
  { id: "linen", name: "Linen cotton", fibre: "Blends", content: "55% linen, 45% cotton", gsm: [130, 150, 180], feel: "Airy with a natural slub.", use: "Summer shirts and trousers" },
  { id: "ripstop", name: "Ripstop", fibre: "Blends", content: "65% polyester, 35% cotton", gsm: [110, 140, 180], feel: "Light, with a grid that stops tears.", use: "Uniforms, light outerwear" },
  { id: "poly", name: "Performance poly mesh", fibre: "Polyester", content: "100% polyester", gsm: [110, 130, 150, 180], feel: "Open, cool and quick to dry.", use: "Jerseys, bibs, shorts" },
  { id: "poly-interlock", name: "Sports interlock", fibre: "Polyester", content: "100% polyester", gsm: [140, 160, 180, 220], feel: "Smooth, fluid and good for sublimation.", use: "Team wear, track sets" },
  { id: "polar", name: "Polar fleece", fibre: "Polyester", content: "100% polyester", gsm: [180, 240, 280, 320], feel: "Fluffy, warm and light.", use: "Fleece jackets, quarter zips" },
  { id: "taffeta", name: "Taffeta and windbreaker", fibre: "Polyester", content: "100% polyester", gsm: [60, 75, 90, 120], feel: "Thin, silky and wind blocking.", use: "Windbreakers, linings" },
  { id: "softshell", name: "Softshell", fibre: "Polyester", content: "Polyester with fleece backing", gsm: [260, 300, 340], feel: "Matte face, warm inside.", use: "Outdoor and work jackets" },
  { id: "stretch-jersey", name: "Stretch jersey", fibre: "Stretch", content: "95% cotton, 5% elastane", gsm: [180, 200, 220, 240], feel: "Soft with stretch and recovery.", use: "Fitted tees, leggings" },
  { id: "nylon", name: "Nylon stretch", fibre: "Stretch", content: "78% nylon, 22% elastane", gsm: [200, 240, 280], feel: "Dense, smooth four-way stretch.", use: "Activewear, compression, swim" },
];

// Studio details for the library fabrics beyond the first nine. Feel and "best for" come from the library entry.
// deco letters, in order: screen, embroidery, sublimation, labels, transfer, wash (b best, g good, n not suited).
const LV: Record<string, Level> = { b: "best", g: "good", n: "no" };
function add(id: string, made: string, breath: number, warmth: number, stretch: number, structure: number, deco: string, care: string) {
  const f = library.find((x) => x.id === id)!;
  const [screen, embroidery, sublimation, labels, transfer, wash] = [...deco].map((c) => LV[c]);
  fabricDetails[id] = { feel: f.feel, made, best: f.use.split(", "), breath, warmth, stretch, structure, deco: { screen, embroidery, sublimation, labels, transfer, wash }, care };
}
add("slub", "Single knit from yarn with thick and thin places.", 4, 2, 3, 2, "ggnbgb", "The streaks are part of the yarn, so no two metres look exactly alike.");
add("interlock", "Double knit cotton, smooth on both faces.", 3, 3, 3, 3, "bbnbbb", "Stays opaque and keeps its edges flat after washing.");
add("waffle", "Knit with square raised cells.", 4, 4, 4, 2, "ggnbgg", "The cells can tighten on first wash, so we pre-wash on request.");
add("cvc", "Cotton-rich blend jersey with a two-tone marl.", 4, 2, 3, 2, "bgnbbb", "Dries faster and shrinks less than all-cotton jersey.");
add("canvas", "Tightly woven heavy cotton.", 2, 3, 1, 5, "bbnbgb", "Softens with wear and takes enzyme washing well.");
add("oxford", "Basket weave with coloured warp and white weft.", 4, 2, 1, 3, "gbnbgg", "Easy to press and smart enough for daily uniform.");
add("poplin", "Fine plain weave.", 4, 1, 1, 2, "ggnbgg", "Smooth surface for small, neat embroidery.");
add("corduroy", "Woven cotton with cut pile cords.", 2, 4, 2, 4, "nbnbgg", "Wash inside out so the cords stay full.");
add("flannel", "Woven cotton, brushed to raise the surface.", 3, 4, 1, 2, "gbnbgg", "Checks are woven in, so the pattern does not print off.");
add("linen", "Plain weave of linen and cotton yarns.", 5, 1, 1, 3, "gbnbgg", "Creases naturally, which is part of the look.");
add("poly-interlock", "Smooth double knit polyester.", 4, 2, 3, 2, "ggbgbn", "Sublimated artwork will not crack or peel.");
add("polar", "Polyester knit brushed into a soft pile.", 3, 5, 3, 2, "nbggnn", "Keep away from high heat, which flattens the pile.");
add("taffeta", "Fine, tight polyester weave.", 2, 1, 1, 2, "ggggbn", "Low heat only. Dries within minutes.");
add("softshell", "Woven face bonded to a fleece back.", 2, 4, 3, 4, "gbngbn", "Wash cold and do not use softener, to protect the bond.");
add("stretch-jersey", "Cotton jersey knitted with elastane.", 4, 2, 5, 1, "bgnbgb", "Avoid high heat so the stretch recovers.");
add("nylon", "Dense warp knit with high elastane.", 4, 2, 5, 3, "gngggn", "Cold wash, no softener, dry flat.");

const SHORT: Record<string, string> = { jersey: "Jersey", slub: "Slub", interlock: "Interlock", pique: "Piqué", rib: "Rib", waffle: "Waffle", terry: "Terry", fleece: "Fleece", cvc: "CVC melange", twill: "Twill", canvas: "Canvas", denim: "Denim", oxford: "Oxford", poplin: "Poplin", corduroy: "Corduroy", flannel: "Flannel", linen: "Linen cotton", ripstop: "Ripstop", poly: "Poly mesh", "poly-interlock": "Sports interlock", polar: "Polar fleece", taffeta: "Taffeta", softshell: "Softshell", "stretch-jersey": "Stretch jersey", nylon: "Nylon stretch" };

/** The library in the shape the Fabric Studio reads. */
export const studioFabrics = library.map((f) => ({ id: f.id, short: SHORT[f.id], name: f.name, gsm: `${Math.min(...f.gsm)} to ${Math.max(...f.gsm)} gsm`, use: f.use }));
