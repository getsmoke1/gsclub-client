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
  /** hero gradient colors [from, to] (hex) */
  colors?: [string, string];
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
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "watermelon-ice",
    flavorName: "Watermelon Ice",
    match: ["watermelon ice"],
    keyword: "geek bar watermelon ice",
    taste: [
      "Geek Bar Watermelon Ice is a ripe, juicy watermelon flavor with a cold menthol finish. The melon tastes like cut fruit rather than candy, and the ice arrives on the exhale.",
      "It is one of the most searched Geek Bar flavors because it is simple and easy to like: sweet, refreshing and not heavy, so it works from the first puff to the last.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Watermelon Ice is for",
        paragraphs: [
          "Watermelon Ice is the safe pick if you want a fruit flavor that does not surprise you. The sweetness is natural-melon sweet, the cooling is moderate, and nothing sticks around in the aftertaste. It is a good first Geek Bar flavor and a good one to come back to.",
          "If you want a sharper, colder hit, look at Geek Bar Stone Freeze. If you want the melon blended with another fruit, Blueberry Watermelon is the next step.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Watermelon Ice",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Watermelon Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "blueberry-watermelon"], ["raz", "watermelon-ice"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "blue-razz-ice",
    flavorName: "Blue Razz Ice",
    match: ["blue razz ice"],
    keyword: "geek bar blue razz ice",
    taste: [
      "Blue Razz Ice is the classic blue raspberry vape flavor: sweet, slightly tart candy-raspberry with a clean menthol chill behind it.",
      "It is bold and sweet at the start and cooler toward the end, which makes it one of the most popular flavors in the Geek Bar range.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Blue Razz Ice is for",
        paragraphs: [
          "Blue razz is the flavor most people picture when they think of a sweet-and-icy disposable. Geek Bar's version leans candy-like, with a tart edge that keeps it from getting syrupy. It suits anyone who likes bright, sweet flavors with a cold finish.",
          "If you want less sugar and more cold, try a mint flavor. If you want blue raspberry with a different brand's twist, compare it with RAZ Blue Raz Ice.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Blue Razz Ice",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Blue Razz Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "blue-raz-ice"], ["geek-bar", "triple-berry-ice"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "miami-mint",
    flavorName: "Miami Mint",
    match: ["miami mint"],
    keyword: "geek bar miami mint",
    taste: [
      "Geek Bar Miami Mint is a straight mint flavor: cool spearmint-style mint with a smooth, slightly sweet finish and no fruit.",
      "It is clean and refreshing, a good choice for people who want a menthol-leaning vape without a sugary taste.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Miami Mint is for",
        paragraphs: [
          "Miami Mint is for vapers who want mint and nothing else. The cooling is steady rather than sharp, so it is easy to vape all day, and it has no fruit or candy notes to get tiring.",
          "If you want mint with some fruit in it, look at the Ice flavors. If you want a cooler, more intense mint, Cool Mint is the stronger sibling.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Miami Mint",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Miami Mint, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "cool-mint"], ["fume", "miami-mint"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "cool-mint",
    flavorName: "Cool Mint",
    match: ["cool mint"],
    keyword: "geek bar cool mint",
    taste: [
      "Geek Bar Cool Mint is a crisp peppermint-style flavor with a strong, fresh chill and almost no sweetness.",
      "It is one of the coldest non-fruit flavors in the range and a go-to for people who like a sharp mint hit.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Cool Mint is for",
        paragraphs: [
          "Cool Mint is the colder, drier option next to Miami Mint. The cooling is front and center, which suits people moving over from menthol cigarettes or anyone who finds fruit flavors too sweet.",
          "If you want mint that is softer and slightly sweet, Miami Mint is the better match. For mint with fruit, try an Ice flavor.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Cool Mint",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Cool Mint, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "miami-mint"], ["fume", "mint-ice"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "sour-apple-ice",
    flavorName: "Sour Apple Ice",
    match: ["sour apple ice"],
    keyword: "geek bar sour apple ice",
    taste: [
      "Sour Apple Ice tastes like a green apple candy: sharp, tart apple up front and a cool menthol finish.",
      "The sourness gives it a lot of character, and the ice softens the tartness so it stays enjoyable puff after puff.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Sour Apple Ice is for",
        paragraphs: [
          "Sour Apple Ice is for people who like their fruit tart. It is not sugary, the apple is crisp and green, and the cooling keeps it fresh.",
          "If you want sour with berries instead of apple, look at Sour Gush or Sour Straws. For a sweeter apple-free choice, try Watermelon Ice.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Sour Apple Ice",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Sour Apple Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "sour-gush"], ["geek-bar", "sour-straws"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "white-peach-raspberry",
    flavorName: "White Peach Raspberry",
    match: ["white peach raspberry"],
    keyword: "geek bar white peach raspberry",
    taste: [
      "White Peach Raspberry blends soft white peach with sweet raspberry, a gentle, slightly floral fruit mix with no menthol.",
      "The peach rounds off the raspberry's tartness, so the flavor stays smooth and easy to vape.",
    ],
    guide: [
      {
        heading: "Who Geek Bar White Peach Raspberry is for",
        paragraphs: [
          "This is the flavor to choose if you want fruit without ice. The peach is mellow, the raspberry adds a little tartness, and the whole thing tastes like a fruit drink.",
          "If you want the same peach idea with some cold in it, try Peach Slush. For something sharper, look at the sour flavors.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in White Peach Raspberry",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in White Peach Raspberry, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["fume", "peach-ice"], ["geek-bar", "strawberry-banana"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "strawberry-banana",
    flavorName: "Strawberry Banana",
    match: ["strawberry banana"],
    keyword: "geek bar strawberry banana",
    taste: [
      "Strawberry Banana is a sweet, smooth mix of ripe strawberry and creamy banana, like a fruit smoothie.",
      "There is no menthol, so the flavor stays soft and dessert-like from the first puff to the last.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Strawberry Banana is for",
        paragraphs: [
          "Strawberry Banana suits people who like sweet, rounded flavors with a bit of creaminess. It is the opposite of a sharp, icy flavor: mellow, fruity and easy.",
          "If you want strawberry with some tartness, try Strawberry Lemonade. For strawberry with kiwi, look at the Strawberry Kiwi listings in our Geek Bar range.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Strawberry Banana",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Strawberry Banana, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "strawberry-lemonade"], ["fume", "strawberry-banana"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "mexico-mango",
    flavorName: "Mexico Mango",
    match: ["mexico mango"],
    keyword: "geek bar mexico mango",
    taste: [
      "Mexico Mango is a ripe, sweet mango flavor with a tropical, slightly tangy edge.",
      "It tastes like fresh mango rather than candy, and it works well for people who like tropical flavors without any cooling.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Mexico Mango is for",
        paragraphs: [
          "Mango is a favorite for people who want a full, juicy fruit taste. Geek Bar's version is sweet with a little tang, and the lack of menthol lets the fruit come through clearly.",
          "If you want more cold in your tropical flavor, look at the Ice flavors. For another mango option from a different brand, compare Fume Mango Tango.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Mexico Mango",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Mexico Mango, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["fume", "mango-tango"], ["geek-bar", "pink-lemonade"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "triple-berry-ice",
    flavorName: "Triple Berry Ice",
    match: ["triple berry ice"],
    keyword: "geek bar triple berry ice",
    taste: [
      "Triple Berry Ice mixes three berries, in the style of strawberry, blueberry and raspberry, with a cold menthol finish.",
      "The berries are sweet and slightly tart, and the ice keeps the mix from tasting heavy.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Triple Berry Ice is for",
        paragraphs: [
          "If one berry is not enough, Triple Berry Ice gives you a blended berry taste with a clear cool-down. It is sweeter than Blue Razz Ice and rounder, with no single berry dominating.",
          "For a sharper, more candy-like berry, try Blue Razz Ice. For a berry flavor without ice, Blueberry Jam is the softer option.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Triple Berry Ice",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Triple Berry Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "blue-razz-ice"], ["raz", "blueberry-yummy"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "blueberry-watermelon",
    flavorName: "Blueberry Watermelon",
    match: ["blueberry watermelon"],
    keyword: "geek bar blueberry watermelon",
    taste: [
      "Blueberry Watermelon pairs sweet blueberry with juicy watermelon, a fruity blend that is sweet and slightly cooling.",
      "The two fruits balance each other: blueberry brings depth, watermelon keeps it fresh and light.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Blueberry Watermelon is for",
        paragraphs: [
          "This is a good pick if plain watermelon feels too simple. The blueberry adds a darker, rounder note, so the flavor lasts longer on the palate.",
          "Compare it with RAZ Blueberry Watermelon if you like the combination and want to see how another brand handles it, or step back to Watermelon Ice for the plain version.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Blueberry Watermelon",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Blueberry Watermelon, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "blueberry-watermelon"], ["geek-bar", "watermelon-ice"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "sour-straws",
    flavorName: "Sour Straws",
    match: ["sour straws"],
    keyword: "geek bar sour straws",
    taste: [
      "Sour Straws recreates sour candy belts: sweet fruit coated in a tart, sugary sourness.",
      "It is a playful candy flavor with a clear sour kick that fades into sweetness on the exhale.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Sour Straws is for",
        paragraphs: [
          "Sour Straws is for people who grew up on sour candy. The sourness is up front and the sweetness follows, so each puff has a little contrast.",
          "For a softer sour, try Sour Gush. For sour with a cold finish, Sour Apple Ice is a good alternative.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Sour Straws",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Sour Straws, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "sour-gush"], ["geek-bar", "sour-apple-ice"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "grape-slush",
    flavorName: "Grape Slush",
    match: ["grape slush"],
    keyword: "geek bar grape slush",
    taste: [
      "Grape Slush tastes like a frozen grape drink: sweet purple grape with a light, icy chill.",
      "The grape is rich and juicy, and the slush-style cooling makes it feel refreshing instead of heavy.",
    ],
    guide: [
      {
        heading: "Who Geek Bar Grape Slush is for",
        paragraphs: [
          "Grape flavors are a staple of disposable vapes, and the slush version adds just enough cold to keep it fresh. It is sweet, round and easy to like.",
          "For a lighter, tangier fruit slush, try Peach Slush. For grape in a different style, compare Fume White Grape.",
        ],
      },
      {
        heading: "Choosing the right Geek Bar device in Grape Slush",
        paragraphs: [
          "The table above lists every Geek Bar device we carry in Grape Slush, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "white-grape-gush"], ["fume", "white-grape"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "miami-mint",
    flavorName: "Miami Mint",
    match: ["miami mint"],
    keyword: "raz miami mint",
    taste: [
      "RAZ Miami Mint is a cool, clean mint with a light sweetness and a smooth finish.",
      "It is a no-fruit flavor for people who want a refreshing, easy mint from a high-puff RAZ device.",
    ],
    guide: [
      {
        heading: "Who RAZ Miami Mint is for",
        paragraphs: [
          "Miami Mint is RAZ's answer to the plain mint flavor. It stays cool without being harsh, and there are no extra fruit notes to compete with the mint.",
          "If you want fruit with your cold, try RAZ Watermelon Ice. For the same mint idea from other brands, compare Geek Bar Miami Mint and Fume Miami Mint.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Miami Mint",
        paragraphs: [
          "The table above lists every RAZ device we carry in Miami Mint, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "miami-mint"], ["fume", "miami-mint"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "hawaiian-punch",
    flavorName: "Hawaiian Punch",
    match: ["hawaiian punch"],
    keyword: "raz hawaiian punch",
    taste: [
      "Hawaiian Punch is a mixed tropical fruit punch flavor: sweet, juicy and a little tangy, like a fruit drink.",
      "It has no menthol, so the blended fruit stays in front.",
    ],
    guide: [
      {
        heading: "Who RAZ Hawaiian Punch is for",
        paragraphs: [
          "Hawaiian Punch is a sweet, party-style flavor. It is not tied to one fruit, so it tastes like a bright mix, which suits people who like juice-style vapes.",
          "For something with more cold, try RAZ Watermelon Ice. For a tangier, more citrus-led option, look at Fume Texas Citrus Rush.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Hawaiian Punch",
        paragraphs: [
          "The table above lists every RAZ device we carry in Hawaiian Punch, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "watermelon-ice"], ["fume", "texas-citrus-rush"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "blue-raz-ice",
    flavorName: "Blue Raz Ice",
    match: ["blue raz ice"],
    keyword: "raz blue raz ice",
    taste: [
      "RAZ Blue Raz Ice is a blue raspberry flavor with sweet, tart berry and a cold menthol finish.",
      "It follows the classic blue razz style, with RAZ's strong flavor delivery on a high-puff device.",
    ],
    guide: [
      {
        heading: "Who RAZ Blue Raz Ice is for",
        paragraphs: [
          "Blue Raz Ice is for fans of bright, sweet-and-icy flavors. The raspberry is candy-like with a tart edge, and the menthol keeps the finish clean.",
          "For the same idea from Geek Bar, see Blue Razz Ice. For a deeper berry mix, look at RAZ Blueberry Yummy.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Blue Raz Ice",
        paragraphs: [
          "The table above lists every RAZ device we carry in Blue Raz Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "blue-razz-ice"], ["raz", "blueberry-yummy"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "dragon-straw-nana",
    flavorName: "Dragon Straw Nana",
    match: ["dragon straw nana"],
    keyword: "raz dragon straw nana",
    taste: [
      "Dragon Straw Nana blends dragon fruit, strawberry and banana into a smooth, sweet tropical mix.",
      "It is creamy and fruity with no menthol, a smoothie-style flavor.",
    ],
    guide: [
      {
        heading: "Who RAZ Dragon Straw Nana is for",
        paragraphs: [
          "Dragon Straw Nana is a flavor for people who want something less common than mint or ice. The dragon fruit is mild, the strawberry sweet and the banana adds body.",
          "If you want a similar smoothie feel with simpler fruit, try Geek Bar Strawberry Banana. For a colder dragon fruit flavor, look at RAZ Iced Blue Dragon.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Dragon Straw Nana",
        paragraphs: [
          "The table above lists every RAZ device we carry in Dragon Straw Nana, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "strawberry-banana"], ["raz", "iced-blue-dragon"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "blueberry-yummy",
    flavorName: "Blueberry Yummy",
    match: ["blueberry yummy"],
    keyword: "raz blueberry yummy",
    taste: [
      "Blueberry Yummy is a sweet, dessert-style blueberry flavor, rich and rounded rather than sharp.",
      "The berry tastes like blueberry candy or jam, with no menthol.",
    ],
    guide: [
      {
        heading: "Who RAZ Blueberry Yummy is for",
        paragraphs: [
          "Blueberry Yummy fits people who want a sweet, filling flavor. It is softer than Blue Raz Ice and has no cold finish, so the berry stays at the center.",
          "For a cooler blueberry, try Blueberry Watermelon. For the Geek Bar take on blueberry sweetness, look at Blueberry Jam.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Blueberry Yummy",
        paragraphs: [
          "The table above lists every RAZ device we carry in Blueberry Yummy, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "blueberry-watermelon"], ["geek-bar", "triple-berry-ice"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "white-grape-gush",
    flavorName: "White Grape Gush",
    match: ["white grape gush"],
    keyword: "raz white grape gush",
    taste: [
      "White Grape Gush is a juicy, light white-grape flavor with a sweet, slightly crisp finish.",
      "White grape is lighter and cleaner than purple grape, so it feels fresh and easy to vape.",
    ],
    guide: [
      {
        heading: "Who RAZ White Grape Gush is for",
        paragraphs: [
          "White Grape Gush is for people who like grape but find purple grape too heavy. It is sweet, crisp and fruity without a cooling hit.",
          "For a similar light grape from Fume, compare White Grape. For a colder grape flavor, try Geek Bar Grape Slush.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in White Grape Gush",
        paragraphs: [
          "The table above lists every RAZ device we carry in White Grape Gush, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["fume", "white-grape"], ["geek-bar", "grape-slush"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "strawberry-peach-gush",
    flavorName: "Strawberry Peach Gush",
    match: ["strawberry peach gush"],
    keyword: "raz strawberry peach gush",
    taste: [
      "Strawberry Peach Gush mixes sweet strawberry with soft peach into a juicy, candy-like fruit blend.",
      "The peach smooths out the strawberry, so the flavor is sweet and round with no menthol.",
    ],
    guide: [
      {
        heading: "Who RAZ Strawberry Peach Gush is for",
        paragraphs: [
          "This flavor is a good fit for people who like fruit-cup and peach-ring style tastes. It is sweet and easy, with the two fruits sharing the spotlight.",
          "For a peach flavor with ice, look at Fume Peach Ice. For the classic RAZ peach, see Georgia Peach.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Strawberry Peach Gush",
        paragraphs: [
          "The table above lists every RAZ device we carry in Strawberry Peach Gush, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "georgia-peach"], ["fume", "peach-ice"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "strawberry-blast",
    flavorName: "Strawberry Blast",
    match: ["strawberry blast"],
    keyword: "raz strawberry blast",
    taste: [
      "Strawberry Blast is a bold, sweet strawberry flavor with a juicy, candy-like profile.",
      "It stays focused on strawberry, which makes it straightforward and satisfying.",
    ],
    guide: [
      {
        heading: "Who RAZ Strawberry Blast is for",
        paragraphs: [
          "Strawberry Blast is the pick if you want strawberry front and center. It is sweeter and more candy-style than a cream or dessert flavor.",
          "For strawberry with a creamy dessert angle, look at RAZ Strawberry Shortcake. For strawberry in a blend, try Strawberry Peach Gush.",
        ],
      },
      {
        heading: "Choosing the right RAZ device in Strawberry Blast",
        paragraphs: [
          "The table above lists every RAZ device we carry in Strawberry Blast, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "strawberry-shortcake"], ["raz", "strawberry-peach-gush"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "white-grape",
    flavorName: "White Grape",
    match: ["white grape"],
    keyword: "fume white grape",
    taste: [
      "Fume White Grape is a sweet, juicy white-grape flavor that tastes light and slightly crisp.",
      "It has no menthol, so the grape stays smooth and clean.",
    ],
    guide: [
      {
        heading: "Who Fume White Grape is for",
        paragraphs: [
          "White Grape is a good all-day flavor for people who like grape without the heavy, jammy side. It is easy to vape and does not tire the palate.",
          "For white grape from RAZ, see White Grape Gush. For an icy grape, try Geek Bar Grape Slush.",
        ],
      },
      {
        heading: "Choosing the right Fume device in White Grape",
        paragraphs: [
          "The table above lists every Fume device we carry in White Grape, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "white-grape-gush"], ["geek-bar", "grape-slush"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "texas-citrus-rush",
    flavorName: "Texas Citrus Rush",
    match: ["texas citrus rush"],
    keyword: "fume texas citrus rush",
    taste: [
      "Texas Citrus Rush is a bright citrus mix, in the style of orange and grapefruit, with a sweet, tangy finish.",
      "It tastes like a chilled citrus drink and stays lively from the first puff.",
    ],
    guide: [
      {
        heading: "Who Fume Texas Citrus Rush is for",
        paragraphs: [
          "Texas Citrus Rush is for people who prefer citrus to berries or candy. It is zesty, sweet and refreshing, with a light cool note.",
          "For a lemon-led flavor, try Geek Bar Pink Lemonade. For a mixed tropical flavor, look at RAZ Hawaiian Punch.",
        ],
      },
      {
        heading: "Choosing the right Fume device in Texas Citrus Rush",
        paragraphs: [
          "The table above lists every Fume device we carry in Texas Citrus Rush, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "pink-lemonade"], ["raz", "hawaiian-punch"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "polar-ice",
    flavorName: "Polar Ice",
    match: ["polar ice"],
    keyword: "fume polar ice",
    taste: [
      "Polar Ice is a strong, cold menthol flavor with a hint of sweetness, built around a very icy finish.",
      "It is one of Fume's coldest options and works for people who want maximum chill.",
    ],
    guide: [
      {
        heading: "Who Fume Polar Ice is for",
        paragraphs: [
          "Polar Ice is for those who rate a flavor by how cold it feels. The menthol is strong and clean, with only light sweetness behind it.",
          "For a milder mint, try Fume Mint Ice or Miami Mint. For ice with fruit, compare HQD Black Ice.",
        ],
      },
      {
        heading: "Choosing the right Fume device in Polar Ice",
        paragraphs: [
          "The table above lists every Fume device we carry in Polar Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["fume", "mint-ice"], ["hqd", "black-ice"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "mango-tango",
    flavorName: "Mango Tango",
    match: ["mango tango"],
    keyword: "fume mango tango",
    taste: [
      "Mango Tango is a sweet, ripe mango flavor with a tropical, slightly tangy finish.",
      "It tastes like fresh mango and carries no menthol.",
    ],
    guide: [
      {
        heading: "Who Fume Mango Tango is for",
        paragraphs: [
          "Mango Tango suits fans of juicy tropical flavors. It is full and sweet, a good counterpart to the cooler Ice range.",
          "For a mango from Geek Bar, try Mexico Mango. For a tropical mix, look at RAZ Hawaiian Punch.",
        ],
      },
      {
        heading: "Choosing the right Fume device in Mango Tango",
        paragraphs: [
          "The table above lists every Fume device we carry in Mango Tango, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "mexico-mango"], ["raz", "hawaiian-punch"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "black-ice",
    flavorName: "Black Ice",
    match: ["black ice"],
    keyword: "fume black ice",
    taste: [
      "Fume Black Ice blends dark berries, in the style of blackcurrant and blackberry, with a deep menthol chill.",
      "It is rich and slightly tart, with a strong cooling finish.",
    ],
    guide: [
      {
        heading: "Who Fume Black Ice is for",
        paragraphs: [
          "Black Ice is for people who want depth from their berry flavor and a serious chill. It is drier than candy-style berries.",
          "For the HQD version of the flavor, see HQD Black Ice. For a lighter cold flavor, try Fume Mint Ice.",
        ],
      },
      {
        heading: "Choosing the right Fume device in Black Ice",
        paragraphs: [
          "The table above lists every Fume device we carry in Black Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["hqd", "black-ice"], ["fume", "mint-ice"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "peach-ice",
    flavorName: "Peach Ice",
    match: ["peach ice"],
    keyword: "fume peach ice",
    taste: [
      "Peach Ice is sweet, juicy peach with a cool menthol finish.",
      "The peach tastes like ripe fruit, and the ice keeps the sweetness fresh.",
    ],
    guide: [
      {
        heading: "Who Fume Peach Ice is for",
        paragraphs: [
          "Peach Ice suits anyone who likes soft fruit flavors with a cold finish. It is smoother than citrus and less sharp than berry-ice flavors.",
          "For a peach and strawberry blend, look at RAZ Strawberry Peach Gush. For peach with raspberry, try Geek Bar White Peach Raspberry.",
        ],
      },
      {
        heading: "Choosing the right Fume device in Peach Ice",
        paragraphs: [
          "The table above lists every Fume device we carry in Peach Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "strawberry-peach-gush"], ["geek-bar", "white-peach-raspberry"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "strawberry-banana",
    flavorName: "Strawberry Banana",
    match: ["strawberry banana"],
    keyword: "fume strawberry banana",
    taste: [
      "Fume Strawberry Banana is a sweet, creamy blend of strawberry and banana, like a fruit smoothie.",
      "It has no menthol, so the flavor stays soft and rounded.",
    ],
    guide: [
      {
        heading: "Who Fume Strawberry Banana is for",
        paragraphs: [
          "Strawberry Banana is a comfort flavor for people who like sweet, mellow fruit. It is easy on the palate and good for long sessions.",
          "For the Geek Bar version, see Strawberry Banana. For a similar smoothie style with dragon fruit, try RAZ Dragon Straw Nana.",
        ],
      },
      {
        heading: "Choosing the right Fume device in Strawberry Banana",
        paragraphs: [
          "The table above lists every Fume device we carry in Strawberry Banana, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "strawberry-banana"], ["raz", "dragon-straw-nana"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "sour-apple-ice",
    flavorName: "Sour Apple Ice",
    match: ["sour apple ice"],
    keyword: "hqd sour apple ice",
    taste: [
      "HQD Sour Apple Ice is a tart green-apple flavor with a clean menthol finish.",
      "The sourness is clear but not harsh, and the ice rounds it off.",
    ],
    guide: [
      {
        heading: "Who HQD Sour Apple Ice is for",
        paragraphs: [
          "Sour Apple Ice is for people who like their fruit sharp. It is crisp rather than sweet and pairs the apple with steady cooling.",
          "For the Geek Bar take on this flavor, see Sour Apple Ice. For a darker, colder HQD flavor, try Black Ice.",
        ],
      },
      {
        heading: "Choosing the right HQD device in Sour Apple Ice",
        paragraphs: [
          "The table above lists every HQD device we carry in Sour Apple Ice, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "sour-apple-ice"], ["hqd", "black-ice"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "strawberry-lemonade",
    flavorName: "Strawberry Lemonade",
    match: ["strawberry lemonade"],
    keyword: "hqd strawberry lemonade",
    taste: [
      "HQD Strawberry Lemonade combines sweet strawberry with tart lemonade, a bright, refreshing fruit mix.",
      "The lemon keeps the strawberry from tasting heavy.",
    ],
    guide: [
      {
        heading: "Who HQD Strawberry Lemonade is for",
        paragraphs: [
          "This flavor suits people who like fruit drinks rather than candy. It is sweet at the start with a tart, citrus finish.",
          "For the Geek Bar version, see Strawberry Lemonade. For another HQD option, look at Lush Ice.",
        ],
      },
      {
        heading: "Choosing the right HQD device in Strawberry Lemonade",
        paragraphs: [
          "The table above lists every HQD device we carry in Strawberry Lemonade, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "strawberry-lemonade"], ["hqd", "lush-ice"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "blueberry-watermelon",
    flavorName: "Blueberry Watermelon",
    match: ["blueberry watermelon"],
    keyword: "hqd blueberry watermelon",
    taste: [
      "HQD Blueberry Watermelon is a sweet blend of blueberry and juicy watermelon with a light cool finish.",
      "The blueberry adds depth to the melon, so it tastes fuller than plain watermelon.",
    ],
    guide: [
      {
        heading: "Who HQD Blueberry Watermelon is for",
        paragraphs: [
          "Blueberry Watermelon is a good middle ground between a berry flavor and a melon flavor. It is sweet and easy, with no sharp edges.",
          "To compare the same combination across brands, see Geek Bar and RAZ Blueberry Watermelon. For plain melon with ice, try HQD Lush Ice.",
        ],
      },
      {
        heading: "Choosing the right HQD device in Blueberry Watermelon",
        paragraphs: [
          "The table above lists every HQD device we carry in Blueberry Watermelon, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "blueberry-watermelon"], ["raz", "blueberry-watermelon"]],
  },
  {
    brandSlug: "foger",
    brandName: "Foger",
    flavorSlug: "pink-lemonade",
    flavorName: "Pink Lemonade",
    match: ["pink lemonade"],
    keyword: "foger pink lemonade",
    taste: [
      "Foger Pink Lemonade is a sweet-tart lemonade flavor with a soft berry note.",
      "It tastes like a cold glass of pink lemonade, bright and refreshing.",
    ],
    guide: [
      {
        heading: "Who Foger Pink Lemonade is for",
        paragraphs: [
          "Pink Lemonade is an easy, summery flavor for people who like fruit drinks. The tartness keeps the sweetness in check, so it works for long sessions.",
          "For the Geek Bar version, see Pink Lemonade. For a citrus-forward flavor, try Fume Texas Citrus Rush.",
        ],
      },
      {
        heading: "Choosing the right Foger device in Pink Lemonade",
        paragraphs: [
          "The table above lists every Foger device we carry in Pink Lemonade, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["geek-bar", "pink-lemonade"], ["fume", "texas-citrus-rush"]],
  },
  {
    brandSlug: "foger",
    brandName: "Foger",
    flavorSlug: "strawberry-b-pop",
    flavorName: "Strawberry B-Pop",
    match: ["strawberry b-pop"],
    keyword: "foger strawberry b-pop",
    taste: [
      "Strawberry B-Pop is a sweet strawberry candy flavor with a creamy, bubblegum-style finish.",
      "It is a playful, dessert-like taste that is popular with fans of candy flavors.",
    ],
    guide: [
      {
        heading: "Who Foger Strawberry B-Pop is for",
        paragraphs: [
          "Strawberry B-Pop is for people who want a sweet, nostalgic flavor. The strawberry is rich and the finish is soft, with no cooling.",
          "For a plain strawberry flavor, try RAZ Strawberry Blast. For strawberry with banana, look at Geek Bar Strawberry Banana.",
        ],
      },
      {
        heading: "Choosing the right Foger device in Strawberry B-Pop",
        paragraphs: [
          "The table above lists every Foger device we carry in Strawberry B-Pop, with puff count, nicotine strength and current price, and shows which ones are in stock or on pre-order. The flavor is built the same way across devices, so choose by puff count and price rather than by taste.",
        ],
      },
    ],
    related: [["raz", "strawberry-blast"], ["geek-bar", "strawberry-banana"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "purple-drank",
    flavorName: "Purple Drank",
    match: ["purple drank"],
    keyword: "hqd purple drank",
    taste: [
      "HQD Purple Drank is a sweet, deep-purple fruit flavor in the grape family. Think grape soda or grape candy, round and sugary, rather than a menthol or mint flavor.",
      "It is currently sold in the HQD Go, a large-capacity rechargeable device rated at 35,000 puffs. Check the Buy section on this page for today's price and stock.",
    ],
    colors: ["#7c3aed", "#ec4899"],
    guide: [
      {
        heading: "About HQD Purple Drank",
        paragraphs: [
          "Purple Drank is one of the flavors people search for by name, usually together with the brand: \"HQD Purple Drank\". We keep a dedicated page for it so you can see the device, price and stock in one place instead of scrolling through the whole HQD catalog.",
          "If you like grape, berry and candy-style flavors, this is the HQD flavor to look at first. If you prefer something colder, HQD Black Ice is the menthol-style option from the same brand, and HQD Grape is a simpler, straight grape flavor in smaller devices.",
        ],
      },
      {
        heading: "Is the HQD Go right for you?",
        paragraphs: [
          "The HQD Go is built for people who want one device to last a long time. At 35,000 puffs it is the highest-capacity HQD device we sell, and it is rechargeable, so you are not limited by the battery before the e-liquid runs out.",
          "The trade-off is price: a Go costs more up front than a 15,000-puff HQD Cuvie Glaze. If you only want to try the grape idea first, HQD Grape in the Cuvie Glaze is the cheaper way to start. Purple Drank on the Go makes more sense once you know you like the flavor.",
        ],
      },
    ],
    related: [["hqd", "black-ice"], ["hqd", "lush-ice"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "razz-quake",
    flavorName: "Razz Quake",
    match: ["razz quake"],
    keyword: "hqd razz quake",
    taste: [
      "HQD Razz Quake is a razz-style (raspberry) fruit flavor from HQD, in the same family as the blue razz flavors many disposable vapers already know: sweet, a little tart, and fruity rather than minty.",
      "It is sold in the HQD Go, a rechargeable device rated at 35,000 puffs. Use the Buy section on this page for the current price and stock.",
    ],
    colors: ["#e11d48", "#3b82f6"],
    guide: [
      {
        heading: "About HQD Razz Quake",
        paragraphs: [
          "Razz Quake is an HQD flavor name, so it is easy to confuse with the RAZ brand. It is not a RAZ product: it comes from HQD and is sold on the HQD Go. If you are looking for the RAZ brand itself, see our RAZ flavor pages.",
          "We keep this page separate from the main HQD category so that anyone searching for \"HQD Razz Quake\" lands on the exact device, price and stock, with a short explanation of what the flavor is.",
        ],
      },
      {
        heading: "Choosing a device for Razz Quake",
        paragraphs: [
          "Right now Razz Quake is listed on one device, the HQD Go. It is the largest-capacity HQD we carry, at 35,000 puffs, and it recharges, which makes it a fit for people who vape every day and do not want to reorder every week.",
          "If you want a fruity HQD flavor in a lighter, cheaper device, look at HQD Beach Day or HQD Grape on the Cuvie Glaze (15,000 puffs). If you like razz flavors in general, our Geek Bar Blue Razz Ice page is the closest match from another brand.",
        ],
      },
    ],
    related: [["hqd", "black-ice"], ["geek-bar", "blue-razz-ice"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "beach-day",
    flavorName: "Beach Day",
    match: ["beach day"],
    keyword: "hqd beach day",
    taste: [
      "HQD Beach Day is a fruit-forward flavor from the HQD Cuvie line. It is a sweet, light, easy-drinking profile rather than a menthol or tobacco-style flavor.",
      "It is listed on the HQD Cuvie Glaze, a 15,000-puff device. Use the Buy section on this page for the current price and stock.",
    ],
    colors: ["#06b6d4", "#f97316"],
    guide: [
      {
        heading: "About HQD Beach Day",
        paragraphs: [
          "Beach Day is a flavor people usually search for together with the model name, as in \"HQD Beach Day\" or \"Beach Day Cuvie Glaze\". This page puts the device, price and stock for that exact flavor in one place.",
          "Because Beach Day is a lighter fruit flavor, it works well for people who find stronger menthol flavors like HQD Black Ice too cold. To compare it with something similar, HQD Lush Ice and HQD Strawberry Lemonade are on the \"Similar Flavors\" list below.",
        ],
      },
      {
        heading: "About the HQD Cuvie Glaze",
        paragraphs: [
          "The Cuvie Glaze is a mid-capacity disposable rated at 15,000 puffs and 5% nicotine, priced well below the 35,000-puff HQD Go. For most people trying a new HQD flavor, it is the sensible middle: more puffs than the small Cuvie devices, without paying for a top-capacity model.",
          "Beach Day is currently listed on this device only. If it sells out, the page stays up and shows it as available for pre-order, so you can still reserve it.",
        ],
      },
    ],
    related: [["hqd", "lush-ice"], ["hqd", "strawberry-lemonade"]],
  },
  {
    brandSlug: "hqd",
    brandName: "HQD",
    flavorSlug: "grape",
    flavorName: "Grape",
    match: ["grape"],
    keyword: "hqd grape",
    taste: [
      "HQD Grape is a straight grape flavor: sweet, ripe purple grape with no menthol and no blended fruit, in the style of grape candy and grape soda.",
      "It comes in several HQD devices, from the HQD Cuvie Glaze (15,000 puffs) to the HQD Everest (25,000 puffs). The table below lists the models, puff counts and prices.",
    ],
    colors: ["#8b5cf6", "#3b82f6"],
    guide: [
      {
        heading: "About HQD Grape",
        paragraphs: [
          "HQD Grape is the plain, no-extras version of the grape idea. If HQD Purple Drank sounds too sweet or you want something simpler, this is the HQD flavor to try. Because it comes in three different devices, it is also an easy way to compare HQD hardware with the flavor held constant.",
          "People often search for this one as \"HQD Grapey\" or \"grapey vape\"; the product is listed under the name Grape.",
        ],
      },
      {
        heading: "Which HQD device for Grape?",
        paragraphs: [
          "The three devices differ mainly in puff count and price. The HQD Click and HQD Cuvie Glaze are both rated at 15,000 puffs and sit at the lower end of the price range. The HQD Everest is rated at 25,000 puffs, so it lasts roughly two thirds longer between purchases.",
          "A simple rule: pick the Click or the Glaze if you want to try the flavor without spending much, and the Everest if you already know you like it and want fewer reorders. All three are 5% nicotine. Stock changes, so check the table at the top of this page for what is available today and what is on pre-order.",
        ],
      },
    ],
    related: [["hqd", "blueberry-watermelon"], ["hqd", "black-ice"]],
  },
  {
    brandSlug: "geek-bar",
    brandName: "Geek Bar",
    flavorSlug: "banana-taffy-freeze",
    flavorName: "Banana Taffy Freeze",
    match: ["banana taffy freeze", "banana taffy"],
    keyword: "geek bar banana taffy freeze",
    taste: [
      "Geek Bar Banana Taffy Freeze is a chewy banana-candy flavor with a cold finish: sweet, soft banana first, then a cooling note on the exhale.",
      "It is sold in several Geek Bar devices, including the Geek Bar X Lite 50K, the Pulse X2 and the Pulse X. The comparison table on this page shows puffs, price and stock for each.",
    ],
    colors: ["#facc15", "#38bdf8"],
    guide: [
      {
        heading: "About Geek Bar Banana Taffy Freeze",
        paragraphs: [
          "Banana Taffy Freeze is the Geek Bar flavor for people who like candy-style banana rather than fresh fruit. The \"Freeze\" in the name refers to the cooling finish; if you want banana without the cold, look at Geek Bar Strawberry Banana instead.",
          "We keep a page for it because people search for the exact name, usually with the brand in front, and expect to see which Geek Bar devices carry it and what they cost.",
        ],
      },
      {
        heading: "Which Geek Bar device?",
        paragraphs: [
          "The Geek Bar X Lite 50K is rated at 50,000 puffs and is the lowest-priced option on this page, which makes it the best value per puff. The Pulse X and Pulse X2 belong to the Pulse line and are priced higher; the Puffs column in the table above shows each device's rating.",
          "If price per puff matters most, start with the X Lite 50K. If you want the Pulse line specifically, compare the Pulse X and Pulse X2 in the table. Availability changes, and anything out of stock is shown as pre-order rather than removed.",
        ],
      },
    ],
    related: [["geek-bar", "strawberry-banana"], ["geek-bar", "white-gummy-ice"]],
  },
  {
    brandSlug: "fume",
    brandName: "Fume",
    flavorSlug: "cotton-candy",
    flavorName: "Cotton Candy",
    match: ["cotton candy"],
    keyword: "fume cotton candy",
    taste: [
      "Fume Cotton Candy tastes like spun sugar from a fair: light, sweet and a little floral, with no menthol and no sharpness.",
      "It is an easy flavor for people who like sweets, and it is sold across several Fume devices. The table below shows the models, puff counts and current prices.",
    ],
    colors: ["#f472b6", "#22d3ee"],
    guide: [
      {
        heading: "About Fume Cotton Candy",
        paragraphs: [
          "Cotton Candy is a classic sweet flavor and one of the more searched Fume names, often typed as \"cotton candy fume\" or \"fume cotton candy\". It is a pure sweet profile: no menthol, no sharp edges, nothing sour.",
          "That makes it a good starting point for anyone new to Fume, and a good alternative if you find stronger flavors like Fume Mint Ice too cold.",
        ],
      },
      {
        heading: "Fume Infinity or Fume Extra?",
        paragraphs: [
          "The Fume Infinity is the one currently in stock. The Fume Extra costs less and is available for pre-order. Both are 5% nicotine, and the table at the top of this page shows each device's puff rating.",
          "If you want the larger device, choose the Infinity. If you just want to try Cotton Candy for the lowest price, the Extra does that. Check the table for today's stock before you decide.",
        ],
      },
    ],
    related: [["fume", "white-grape"], ["fume", "strawberry-banana"]],
  },
  {
    brandSlug: "raz",
    brandName: "RAZ",
    flavorSlug: "triple-berry-ice",
    flavorName: "Triple Berry Ice",
    match: ["triple berry ice"],
    keyword: "raz triple berry ice",
    taste: [
      "RAZ Triple Berry Ice mixes three berries into one sweet, juicy flavor and finishes with a cold note, so it sits between a pure fruit flavor and a menthol one.",
      "It is sold on the Geek Raz TN9000, a 9,000-puff device. Use the Buy section on this page for the current price and stock.",
    ],
    colors: ["#d946ef", "#3b82f6"],
    guide: [
      {
        heading: "About RAZ Triple Berry Ice",
        paragraphs: [
          "RAZ Triple Berry Ice is a mixed-berry flavor with an icy finish. If you like berry blends and a bit of cold on the exhale, this is the RAZ flavor to look at; if you want the berries without the cold, check the other berry flavors on the RAZ brand page.",
          "People search for it as \"RAZ Triple Berry Ice\" and as \"Triple Berry Ice Raz TN9000\", so this page covers both, with the device, price and stock in one place.",
        ],
      },
      {
        heading: "About the Geek Raz TN9000",
        paragraphs: [
          "The TN9000 is the RAZ device this flavor is listed on, and in our catalog it is named \"Geek Raz TN9000\". It is rated at 9,000 puffs, which puts it between the small 5,000-puff disposables and the 25,000-puff devices. Open the product page for its current nicotine strength and price.",
          "If you want to compare it with a berry flavor from another brand, the similar-flavor links below are a good place to start.",
        ],
      },
    ],
    related: [["raz", "blue-raz-ice"], ["raz", "blueberry-watermelon"]],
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
