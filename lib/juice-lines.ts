// Vape-juice "line" pages: one page per e-liquid line with flavor + nicotine strength pickers.
// Each flavor x strength is its own (hidden-from-index) Product row; the line page is the indexable page.

export interface JuiceStrength {
  mg: string; // "55mg"
  label: string; // "55mg (5.5%)"
}

export interface JuiceLine {
  slug: string;
  name: string; // H1 / product group name
  shortName: string;
  brand: string;
  brandSlug: string;
  // Prefix every product of this line has in its name: "<Flavor> - <namePrefix> <strength>"
  namePrefix: string;
  price: number;
  size: string; // "30ml"
  vgpg: string; // "50/50"
  kind: "salt" | "freebase";
  strengths: JuiceStrength[];
  defaultStrength: string;
  flavors: string[];
  preorder?: boolean;
  seoTitle: string;
  seoDescription: string;
  intro: string[]; // unique body copy
  bestFor: string;
  faqs: { q: string; a: string }[];
}

const SALT_NOTE =
  "Nicotine salt e-liquid absorbs faster and feels smoother than freebase, which is why it is used in low-wattage pod systems and mouth-to-lung devices.";
const FREEBASE_NOTE =
  "Freebase e-liquid at low nicotine strengths is made for sub-ohm tanks, RDAs and higher-wattage mods, where you inhale directly into the lungs.";

export const JUICE_LINES: JuiceLine[] = [
  {
    slug: "raz-x-pod-juice-salt-nic-30ml",
    name: "Raz x Pod Juice Salt Nic E-Liquid 30ml",
    shortName: "Raz x Pod Juice Salt",
    brand: "Raz",
    brandSlug: "raz",
    namePrefix: "Raz x Pod Juice Salt 30ml",
    price: 15.99,
    size: "30ml",
    vgpg: "50/50",
    kind: "salt",
    strengths: [
      { mg: "20mg", label: "20mg (2%)" },
      { mg: "35mg", label: "35mg (3.5%)" },
      { mg: "55mg", label: "55mg (5.5%)" },
    ],
    defaultStrength: "55mg",
    flavors: ["Blue Miami Mint", "Blue Razz Cotton Clouds", "Jewel Spearmint", "Jolly Blue Razz Ice", "Jolly Green Apple", "Pink Berries", "Straw Watermelon Bubblegum Ice", "Strawberry Glazed Donut", "Strawberry Lolly", "White Gummy Ice"],
    seoTitle: "Raz x Pod Juice Salt Nic E-Liquid 30ml | 20, 35, 55mg | GetSmoke",
    seoDescription: "Buy Raz x Pod Juice salt nic e-liquid 30ml for $15.99. 10 flavors, 20mg, 35mg and 55mg nicotine, 50/50 VG/PG for pod systems. Fast US shipping, 21+.",
    intro: [
      "Raz x Pod Juice Salt Nic is a 30ml refill bottle that brings Raz disposable-style flavors to refillable pod systems. Pod Juice makes the liquid, and each bottle uses a 50/50 VG/PG base tuned for low-wattage pod devices.",
      `Pick your flavor and nicotine strength above: 20mg for a lighter hit, 35mg for a balanced one, or 55mg for a strong, fast nicotine salt. ${SALT_NOTE}`,
      "Ten flavors are available, from Blue Miami Mint and Jewel Spearmint to Strawberry Glazed Donut and White Gummy Ice. Use it in pod systems and mouth-to-lung devices, not in sub-ohm tanks or high-wattage mods.",
    ],
    bestFor: "Pod systems and mouth-to-lung (MTL) devices, roughly 10-25 watts.",
    faqs: [
      { q: "What nicotine strengths does Raz x Pod Juice Salt come in?", a: "20mg (2%), 35mg (3.5%) and 55mg (5.5%) nicotine salt." },
      { q: "What devices is it made for?", a: "Low-wattage pod systems and mouth-to-lung devices. Do not use 35mg or 55mg salt in sub-ohm tanks, RDAs or high-wattage mods." },
      { q: "What is the VG/PG ratio?", a: "50/50 VG/PG, which wicks quickly in small pod coils." },
      { q: "How big is the bottle?", a: "30ml, enough for roughly ten to fifteen pod refills depending on pod size." },
    ],
  },
  {
    slug: "raz-x-pod-juice-freebase-100ml",
    name: "Raz x Pod Juice Freebase E-Liquid 100ml",
    shortName: "Raz x Pod Juice Freebase",
    brand: "Raz",
    brandSlug: "raz",
    namePrefix: "Raz x Pod Juice Freebase 100ml",
    price: 15.99,
    size: "100ml",
    vgpg: "70/30",
    kind: "freebase",
    strengths: [
      { mg: "0mg", label: "0mg (nicotine free)" },
      { mg: "3mg", label: "3mg (0.3%)" },
      { mg: "6mg", label: "6mg (0.6%)" },
    ],
    defaultStrength: "3mg",
    flavors: ["Blue Razz Cotton Clouds", "Jewel Spearmint", "Jolly Blue Razz Ice", "Jolly Watermelon", "Pink Burst Chew", "Strawberry Glazed Donut", "Strawberry Lolly", "Tropical Vice City Ice", "Watermelon Skittz", "White Gummy Ice"],
    seoTitle: "Raz x Pod Juice Freebase E-Liquid 100ml | 0, 3, 6mg | GetSmoke",
    seoDescription: "Buy Raz x Pod Juice freebase e-liquid 100ml for $15.99. 10 flavors in 0mg, 3mg and 6mg, 70/30 VG/PG for sub-ohm tanks. Fast US shipping, 21+.",
    intro: [
      "Raz x Pod Juice Freebase is a 100ml bottle of 70/30 VG/PG vape juice for sub-ohm tanks and higher-wattage devices. It carries the same Raz candy, fruit and ice flavor profiles as the salt line, in a bigger bottle and a lower nicotine range.",
      `Choose 0mg for flavor only, 3mg for a light hit or 6mg for a moderate one. ${FREEBASE_NOTE}`,
      "Ten flavors are available, including Jolly Blue Razz Ice, Tropical Vice City Ice, Watermelon Skittz and White Gummy Ice. If you vape on a pod system, choose the salt version instead.",
    ],
    bestFor: "Sub-ohm tanks, RDAs and box mods.",
    faqs: [
      { q: "What nicotine strengths does the freebase line come in?", a: "0mg, 3mg (0.3%) and 6mg (0.6%) freebase nicotine." },
      { q: "What is the VG/PG ratio?", a: "70/30 VG/PG, suited to sub-ohm tanks and cloud-oriented setups." },
      { q: "Can I use it in a pod system?", a: "A thicker 70/30 liquid can be too heavy for small pod coils. Pod users should choose the 50/50 salt version." },
      { q: "How big is the bottle?", a: "100ml, the best value per ml in the Raz x Pod Juice range." },
    ],
  },
  {
    slug: "oxbar-x-pod-juice-salt-nic-30ml",
    name: "Oxbar x Pod Juice Salt Nic E-Liquid 30ml",
    shortName: "Oxbar x Pod Juice Salt",
    brand: "Oxbar",
    brandSlug: "oxbar",
    namePrefix: "Oxbar x Pod Juice Salt 30ml",
    price: 14.99,
    size: "30ml",
    vgpg: "50/50",
    kind: "salt",
    strengths: [
      { mg: "35mg", label: "35mg (3.5%)" },
      { mg: "55mg", label: "55mg (5.5%)" },
    ],
    defaultStrength: "55mg",
    flavors: ["Banana Dream Ice", "Fruity Pebz", "Jewel Cane Mint", "Savage Patch Gummies", "Straw Watermelon Dragonfruit", "Strawberry Orange Pop Ice", "Watermelon Apple Gush", "White Gummy Watermelon"],
    seoTitle: "Oxbar x Pod Juice Salt Nic E-Liquid 30ml | 35, 55mg | GetSmoke",
    seoDescription: "Buy Oxbar x Pod Juice salt nic e-liquid 30ml for $14.99. 8 flavors, 35mg and 55mg nicotine, 50/50 VG/PG for pod systems. Fast US shipping, 21+.",
    intro: [
      "Oxbar x Pod Juice Salt Nic puts Oxbar disposable flavors into a 30ml refill bottle made by Pod Juice. The 50/50 VG/PG nicotine salt base is built for refillable pod systems and mouth-to-lung devices.",
      `Choose 35mg for a smooth, moderate hit or 55mg for a strong nicotine salt. ${SALT_NOTE}`,
      "Eight flavors are available, such as Banana Dream Ice, Savage Patch Gummies, Strawberry Orange Pop Ice and White Gummy Watermelon. Keep it out of sub-ohm tanks and high-wattage mods.",
    ],
    bestFor: "Pod systems and mouth-to-lung (MTL) devices.",
    faqs: [
      { q: "What nicotine strengths does Oxbar x Pod Juice come in?", a: "35mg (3.5%) and 55mg (5.5%) nicotine salt." },
      { q: "What is the VG/PG ratio?", a: "50/50 VG/PG." },
      { q: "Is it for disposables?", a: "No. It is a refill liquid for refillable pod systems, not for disposable vapes." },
      { q: "How big is the bottle?", a: "30ml." },
    ],
  },
  {
    slug: "keep-it-100-vape-juice-100ml",
    name: "Keep It 100 Vape Juice 100ml",
    shortName: "Keep It 100",
    brand: "Keep It 100",
    brandSlug: "keep-it-100",
    namePrefix: "Keep It 100 Vape Juice 100ml",
    price: 7.99,
    size: "100ml",
    vgpg: "70/30",
    kind: "freebase",
    strengths: [
      { mg: "0mg", label: "0mg (nicotine free)" },
      { mg: "3mg", label: "3mg (0.3%)" },
      { mg: "6mg", label: "6mg (0.6%)" },
    ],
    defaultStrength: "3mg",
    flavors: ["Bacco", "Birthday Shake", "Blue Slushie Lemonade", "Dew Drop", "Kiberry Killa", "Maui Blast", "Mint", "Unflavored"],
    seoTitle: "Keep It 100 Vape Juice 100ml | 0, 3, 6mg | GetSmoke",
    seoDescription: "Buy Keep It 100 vape juice 100ml for $7.99. 8 flavors in 0mg, 3mg and 6mg freebase nicotine, 70/30 VG/PG. Fast US shipping, 21+.",
    intro: [
      "Keep It 100 is a budget-friendly 100ml freebase vape juice, one of the first brands to sell big bottles at a low price. The 70/30 VG/PG blend suits sub-ohm tanks and higher-wattage devices.",
      `Choose 0mg, 3mg or 6mg. ${FREEBASE_NOTE}`,
      "Eight options are available, including Bacco tobacco, Birthday Shake, Blue Slushie Lemonade, Maui Blast and a plain Unflavored base.",
    ],
    bestFor: "Sub-ohm tanks, RDAs and box mods.",
    faqs: [
      { q: "What nicotine strengths does Keep It 100 come in?", a: "0mg, 3mg (0.3%) and 6mg (0.6%) freebase nicotine." },
      { q: "What is the VG/PG ratio?", a: "70/30 VG/PG." },
      { q: "How big is the bottle?", a: "100ml." },
      { q: "Is there a tobacco flavor?", a: "Yes, Bacco is a tobacco flavor." },
    ],
  },
  {
    slug: "urban-tale-x-lost-mary-salt-nic-30ml",
    name: "Urban Tale x Lost Mary Salt Nic E-Liquid 30ml",
    shortName: "Urban Tale x Lost Mary Salt",
    brand: "Urban Tale",
    brandSlug: "urban-tale",
    namePrefix: "Urban Tale x Lost Mary Salt 30ml",
    price: 14.99,
    size: "30ml",
    vgpg: "50/50",
    kind: "salt",
    strengths: [
      { mg: "35mg", label: "35mg (3.5%)" },
      { mg: "50mg", label: "50mg (5%)" },
    ],
    defaultStrength: "50mg",
    preorder: true,
    flavors: ["Blue Razz Ice", "Miami Mint", "California Cherry", "Watermelon Ice", "Grapple Peach", "Triple Berry Ice", "Gami", "Strawberry Mango", "Strawberry Ice", "Lemon Lime", "Blueberry Cloudd", "Tropical Mango Ice"],
    seoTitle: "Urban Tale x Lost Mary Salt Nic E-Liquid 30ml | Pre-Order | GetSmoke",
    seoDescription: "Pre-order Urban Tale x Lost Mary salt nic e-liquid 30ml for $14.99. 12 flavors, 35mg and 50mg nicotine, 50/50 VG/PG. Fast US shipping, 21+.",
    intro: [
      "Urban Tale x Lost Mary Salt Nic brings twelve Lost Mary disposable flavors to refillable pod systems in a 30ml bottle with a 50/50 VG/PG nicotine salt base.",
      `Choose 35mg or 50mg nicotine salt. ${SALT_NOTE}`,
      "Flavors include Blue Razz Ice, Miami Mint, California Cherry, Watermelon Ice, Grapple Peach and Tropical Mango Ice. This line is currently available to pre-order.",
    ],
    bestFor: "Pod systems and mouth-to-lung (MTL) devices.",
    faqs: [
      { q: "What nicotine strengths does it come in?", a: "35mg (3.5%) and 50mg (5%) nicotine salt." },
      { q: "Is it in stock?", a: "This line is currently available to pre-order." },
      { q: "What is the VG/PG ratio?", a: "50/50 VG/PG." },
      { q: "How many flavors are there?", a: "Twelve flavors." },
    ],
  },
];

export const getJuiceLine = (slug: string) => JUICE_LINES.find((l) => l.slug === slug);
export const juiceLinePath = (l: JuiceLine) => `/vape-juice/${l.slug}`;

// Product name format: "<Flavor> - <namePrefix> <strength>"
export const juiceProductName = (l: JuiceLine, flavor: string, mg: string) => `${flavor} - ${l.namePrefix} ${mg}`;

// Find the juice line that a product name belongs to (used to canonicalize the per-variant product pages)
export function juiceLineForProductName(name: string): JuiceLine | undefined {
  return JUICE_LINES.find((l) => name.includes(` - ${l.namePrefix} `));
}
