/**
 * "Brand + flavor" landing pages: /brands/<brandSlug>/<flavorSlug>
 *
 * One page per brand+flavor pair that people search for ("raz georgia peach",
 * "hqd black ice"). The page lists every model of that brand sold in that
 * flavor, so Google has one clear page for the query instead of 5-10 product
 * cards competing with each other.
 *
 * `match` = the flavor words a product name starts with (case-insensitive).
 * Keywords and search volumes: SE Ranking, US, Dec 2026.
 */

export type BrandFlavorPage = {
  brandSlug: string;
  brandName: string;
  flavorSlug: string;
  flavorName: string;
  /** product names start with one of these (case-insensitive) */
  match: string[];
  /** main search phrase, used in the title */
  keyword: string;
  /** 2-3 short paragraphs about the flavor itself (no health claims) */
  taste: string[];
  /** extra long-form sections (unique text for the pages we push with backlinks) */
  guide?: { heading: string; paragraphs: string[] }[];
  /** similar flavors on other brand pages: [brandSlug, flavorSlug] */
  related?: [string, string][];
  /** pages we push with backlinks: shown first in link blocks */
  priority?: boolean;
};

export const BRAND_FLAVOR_PAGES: BrandFlavorPage[] = [
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "pink-lemonade",
    flavorName: "Pink Lemonade",
    match: ["pink lemonade"],
    keyword: "pink lemonade geek bar",
    taste: [
      "Geek Bar Pink Lemonade tastes like a glass of cold pink lemonade: squeezed lemon up front, a soft red-berry sweetness behind it and a clean, tart finish.",
      "It is one of the brighter Geek Bar flavors. The citrus keeps it from getting heavy, so it works as an all-day vape for people who like fruity but not candy-sweet.",
    ],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "white-gummy-ice",
    flavorName: "White Gummy Ice",
    match: ["white gummy ice", "white gummy"],
    priority: true,
    keyword: "white gummy ice geek bar",
    taste: [
      "White Gummy Ice is Geek Bar's take on the white gummy bear: a soft pineapple-and-citrus candy flavor that is sweet without being sticky.",
      "A light menthol cool-down sits on the exhale, so each puff finishes crisp. Fans of candy flavors who still want some freshness usually land on this one.",
    ],
    guide: [
      {
        heading: "What makes White Gummy Ice different",
        paragraphs: [
          "Most gummy flavors on the market are red or fruity-sweet. White Gummy Ice goes the other way: a pale, pineapple-citrus gummy with a gentle cooling finish. It is lighter than strawberry or grape candy flavors and easy to vape all day.",
          "The ice is subtle, closer to a breath-mint chill than a hard menthol hit. If you want stronger cooling, look at Geek Bar Stone Freeze or the watermelon flavors instead.",
        ],
      },
      {
        heading: "Which Geek Bar models come in White Gummy Ice",
        paragraphs: [
          "White Gummy Ice is part of the Geek Bar Pulse family. The table above lists every Geek Bar device we carry in this flavor with puffs, nicotine strength and price, so you can pick the Pulse model that fits how long you want one device to last.",
        ],
      },
    ],
    related: [["geek-bar", "sour-gush"], ["geek-bar", "strawberry-lemonade"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "strawberry-lemonade",
    flavorName: "Strawberry Lemonade",
    match: ["strawberry lemonade"],
    keyword: "strawberry lemonade geek bar",
    taste: [
      "Geek Bar Strawberry Lemonade pairs ripe strawberry with a tangy lemonade base. The berry gives it body, the lemon keeps it bright.",
      "It sits between a fruit flavor and a drink flavor: sweet on the inhale, slightly tart on the exhale, with no heavy candy aftertaste.",
    ],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "sour-gush",
    flavorName: "Sour Gush",
    match: ["sour gush"],
    keyword: "sour gush geek bar",
    taste: [
      "Sour Gush is a sour fruit-candy flavor: mixed tropical and berry fruit wrapped in a sugar-sour coating, close to a fruit gusher snack.",
      "The sour edge hits first and fades into a juicy sweet finish. It is for vapers who like their candy flavors with a bit of bite.",
    ],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "stone-freeze",
    flavorName: "Stone Freeze",
    match: ["stone freeze"],
    keyword: "geek bar stone freeze",
    taste: [
      "Stone Freeze is one of Geek Bar's icy flavors: a stone-fruit blend in the style of peach and nectarine, chilled with a strong menthol finish.",
      "The fruit stays soft and mellow while the cooling does most of the work, so it suits people who want a very cold, refreshing vape.",
    ],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "black-ice",
    flavorName: "Black Ice",
    match: ["black ice"],
    priority: true,
    keyword: "hqd black ice",
    taste: [
      "HQD Black Ice combines dark berries, close to blackcurrant and blackberry, with a deep menthol chill. It is one of HQD's best-selling flavors.",
      "The berry gives a slightly tart, rich base and the ice keeps it sharp and clean. People who like strong cooling with some fruit usually stay with it.",
    ],
    guide: [
      {
        heading: "Who HQD Black Ice is for",
        paragraphs: [
          "Black Ice suits vapers who want a strong, cold flavor with a real fruit base rather than plain menthol. The dark-berry side is dry and slightly tart, so it never reads as sugary, and the cooling stays on the exhale instead of numbing the first puff.",
          "If you usually reach for mint or blue razz flavors and want something deeper, this is the HQD flavor to try. If you prefer sweet and creamy profiles, a dessert or candy flavor will fit you better.",
        ],
      },
      {
        heading: "Choosing the right HQD device in Black Ice",
        paragraphs: [
          "HQD sells Black Ice across several Cuvie devices. The compact Cuvie Plus is the budget pick for a lighter, pocket-sized vape, while the larger Cuvie models trade size for many more puffs per device. Use the comparison table above: it shows the puff count, nicotine strength and current price of every Black Ice device we list, and which ones are in stock or on pre-order.",
          "The flavor is built the same way across devices, so pick by puff count and price, not by taste.",
        ],
      },
    ],
    related: [["fume", "mint-ice"], ["hqd", "lush-ice"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "lush-ice",
    flavorName: "Lush Ice",
    match: ["lush ice"],
    keyword: "hqd lush ice",
    taste: [
      "HQD Lush Ice is a cold watermelon flavor: juicy, sweet melon on the inhale and a clean menthol finish on the exhale.",
      "It is a classic summer-fruit profile that stays light, so it works as an everyday flavor for people who like fruit and ice together.",
    ],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "night-crawler",
    flavorName: "Night Crawler",
    match: ["night crawler", "nightcrawler"],
    priority: true,
    keyword: "raz night crawler",
    taste: [
      "RAZ Night Crawler is a sour gummy-worm candy flavor: mixed fruit with a sugar-sour coating, sweet first and tangy at the end.",
      "It is one of RAZ's most searched flavors and a favorite with vapers who like playful candy profiles rather than plain fruit.",
    ],
    guide: [
      {
        heading: "Who RAZ Night Crawler is for",
        paragraphs: [
          "Night Crawler is a sour candy flavor, so it is aimed at people who like a sweet start and a tangy finish. Think gummy worm: the sugar comes first, then the sour coating kicks in. It is brighter and sharper than a plain fruit flavor and has no menthol, so it does not feel cold.",
          "If you want something similar but fruitier, try RAZ Bangin Sour Berries. If you want the opposite, a smooth cool flavor, RAZ Watermelon Ice is the better fit.",
        ],
      },
      {
        heading: "RAZ devices available in Night Crawler",
        paragraphs: [
          "Night Crawler is sold on several RAZ devices, from the 9,000-puff TN9000 to the large LTX 25000. The comparison table above shows each device with its puffs, nicotine strength, price and current stock. The larger LTX 25000 gives the most puffs per device; the TN9000 is the cheaper entry point.",
        ],
      },
    ],
    related: [["raz", "bangin-sour-berries"], ["geek-bar", "sour-gush"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "watermelon-ice",
    flavorName: "Watermelon Ice",
    match: ["watermelon ice"],
    priority: true,
    keyword: "raz watermelon ice",
    taste: [
      "RAZ Watermelon Ice is ripe, juicy watermelon with a cool menthol finish, a simple flavor done cleanly.",
      "The melon is sweet but not syrupy and the ice is noticeable without being harsh, which makes it an easy all-day choice.",
    ],
    guide: [
      {
        heading: "Why Watermelon Ice is such a common first choice",
        paragraphs: [
          "Watermelon with a cool finish is one of the most popular flavor ideas in disposable vapes, because it is easy to like: sweet, juicy and light, with no sour or bitter edge. RAZ keeps the melon close to real watermelon instead of candy, and the cooling stays moderate.",
          "It is a good first RAZ flavor if you are unsure what to pick, and a good everyday flavor for people who vape often and do not want to get tired of it.",
        ],
      },
      {
        heading: "Picking a RAZ device in Watermelon Ice",
        paragraphs: [
          "Watermelon Ice is listed on more than one RAZ device. The table above lists puff count, nicotine strength, price and availability for each one. Devices that are not on the shelf right now can be pre-ordered, so the flavor page stays up to date even when one model sells out.",
          "Looking for a similar flavor from a different brand? See HQD Lush Ice, a cold watermelon flavor, or RAZ Blueberry Watermelon for a fruit mix.",
        ],
      },
    ],
    related: [["hqd", "lush-ice"], ["raz", "blueberry-watermelon"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "strawberry-shortcake",
    flavorName: "Strawberry Shortcake",
    match: ["strawberry shortcake"],
    keyword: "raz strawberry shortcake",
    taste: [
      "RAZ Strawberry Shortcake is a dessert flavor: sweet strawberries over a soft, buttery sponge-cake note with a light cream finish.",
      "It is rich without being heavy, and it is one of the better-known dessert flavors in the RAZ lineup.",
    ],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "georgia-peach",
    flavorName: "Georgia Peach",
    match: ["georgia peach"],
    keyword: "raz georgia peach",
    taste: [
      "RAZ Georgia Peach tastes like a ripe Southern peach: soft, sweet and juicy, with a light fuzzy-skin note instead of a candy flavor.",
      "There is no strong ice in it, so the fruit comes through clearly. It suits vapers who want a natural-tasting single fruit.",
    ],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "blueberry-watermelon",
    flavorName: "Blueberry Watermelon",
    match: ["blueberry watermelon"],
    keyword: "raz blueberry watermelon",
    taste: [
      "RAZ Blueberry Watermelon blends sweet, slightly tart blueberry with fresh watermelon for a bright two-fruit mix.",
      "The blueberry gives depth, the watermelon keeps it light and juicy. It is one of the most popular fruit combinations across RAZ devices.",
    ],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "bangin-sour-berries",
    flavorName: "Bangin Sour Berries",
    match: ["bangin sour berries", "bangin sour berry", "bangin"],
    keyword: "raz bangin sour berries",
    taste: [
      "Bangin Sour Berries is a mixed-berry flavor with a sour-candy twist: raspberry and blueberry notes with a tangy, mouth-puckering edge.",
      "The sourness is clear but balanced by the berry sweetness, so it stays enjoyable puff after puff.",
    ],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "iced-blue-dragon",
    flavorName: "Iced Blue Dragon",
    match: ["iced blue dragon"],
    keyword: "raz iced blue dragon",
    taste: [
      "RAZ Iced Blue Dragon mixes blue raspberry with dragon fruit and finishes with a cold menthol hit.",
      "The blue razz brings sweetness and tang, the dragon fruit adds a mild tropical note, and the ice ties it together.",
    ],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "mint-ice",
    flavorName: "Mint Ice",
    match: ["mint ice"],
    keyword: "fume mint ice",
    taste: [
      "Fume Mint Ice is a straight cooling mint: spearmint-style freshness with an extra menthol chill and almost no sweetness.",
      "It is a go-to for vapers who want a clean, sharp flavor that does not get tiring over the day.",
    ],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "lush-ice",
    flavorName: "Lush Ice",
    match: ["lush ice"],
    keyword: "fume lush ice",
    taste: [
      "Fume Lush Ice is cold watermelon: sweet, juicy melon with a menthol finish that keeps every puff crisp.",
      "It is one of Fume's longest-running flavors and a safe pick if you like fruit with ice.",
    ],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "miami-mint",
    flavorName: "Miami Mint",
    match: ["miami mint"],
    keyword: "fume miami mint",
    taste: [
      "Fume Miami Mint is a sweet, smooth mint: cool peppermint softened with a light candy sweetness, so it feels refreshing without the harsh bite of a pure menthol.",
      "It is one of the most popular Fume flavors, available in the Fume Pro, Fume Extra and Fume Infinity Plus.",
    ],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "dubai-chocolate",
    flavorName: "Dubai Chocolate",
    match: ["dubai chocolate"],
    keyword: "fume dubai chocolate",
    taste: [
      "Fume Dubai Chocolate is a dessert flavor inspired by the viral Dubai chocolate bar: rich milk chocolate with a nutty, pistachio-cream note and a soft sweet finish.",
      "It is a newer Fume flavor that quickly became a favorite for vapers who like dessert profiles, available in the Fume Pro, Fume Extra and Fume Infinity Plus.",
    ],
  },
  {
    brandSlug: "foger",
    brandName: "Foger",
    flavorSlug: "coffee",
    flavorName: "Coffee",
    match: ["coffee"],
    keyword: "foger coffee",
    taste: [
      "Foger Coffee is a smooth roasted-coffee flavor with a light creamy sweetness, closer to a sweetened iced coffee than to black espresso.",
      "It is one of the few coffee flavors among disposable vapes and appeals to people who want something other than fruit, candy or mint.",
    ],
  },
];

export function getBrandFlavorPage(brandSlug: string, flavorSlug: string) {
  return BRAND_FLAVOR_PAGES.find(
    (p) => p.brandSlug === brandSlug && p.flavorSlug === flavorSlug
  );
}

export function getBrandFlavorPagesForBrand(brandSlug: string) {
  // priority pages (the ones we build backlinks to) first, rest in original order
  const all = BRAND_FLAVOR_PAGES.filter((p) => p.brandSlug === brandSlug);
  return [...all.filter((p) => p.priority), ...all.filter((p) => !p.priority)];
}

/** Does a product name belong to this brand+flavor page? (name starts with the flavor) */
export function productMatchesFlavorPage(productName: string, page: BrandFlavorPage) {
  const n = productName.trim().toLowerCase();
  return page.match.some((m) => {
    if (!n.startsWith(m)) return false;
    const next = n.charAt(m.length);
    return next === "" || !/[a-z0-9]/.test(next);
  });
}

/** The brand+flavor page a product card should link to, if any. */
export function findBrandFlavorPageForProduct(productName: string, brandSlug?: string | null) {
  if (!brandSlug) return undefined;
  return BRAND_FLAVOR_PAGES.find(
    (p) => p.brandSlug === brandSlug && productMatchesFlavorPage(productName, p)
  );
}

export const brandFlavorPath = (p: BrandFlavorPage) => `/brands/${p.brandSlug}/${p.flavorSlug}`;
