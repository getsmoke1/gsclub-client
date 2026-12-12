/**
 * Internal links from blog articles to the brand+flavor landing pages.
 *
 * 1. linkifyBrandFlavors(html): turns the first mention of "HQD Black Ice" /
 *    "Black Ice HQD" (and, in an article mostly about one brand, a plain
 *    "Black Ice") into a link to /brands/hqd/black-ice. Only text outside
 *    existing links and headings is touched; each page is linked once per
 *    article, at most MAX_LINKS links per article.
 * 2. pickFlavorPagesForArticle(html, title): which landing pages to list in the
 *    "Shop by flavor" block under the article.
 */
import { BRAND_FLAVOR_PAGES, BrandFlavorPage, brandFlavorPath } from "./brand-flavor-pages";

const MAX_LINKS = 8;

/** How each brand is written in articles. */
const BRAND_ALIASES: Record<string, string[]> = {
  "geek-bar": ["geek bar", "geekbar"],
  hqd: ["hqd"],
  raz: ["raz"],
  fume: ["fume"],
  foger: ["foger"],
};

const SPACE = "(?:\\s|&nbsp;|&#160;)+";
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const phrase = (s: string) => s.trim().split(/\s+/).map(esc).join(SPACE);
const boundary = (body: string) => `(?<![A-Za-z0-9])(?:${body})(?![A-Za-z0-9])`;

function flavorWords(p: BrandFlavorPage) {
  return Array.from(new Set([p.flavorName.toLowerCase(), ...p.match]));
}

function brandRegex(slug: string) {
  return new RegExp(boundary((BRAND_ALIASES[slug] || []).map(phrase).join("|")), "gi");
}

function stripTags(html: string) {
  return html.replace(/<[^>]+>/g, " ");
}

/** The brand an article is mostly about (or null if none / mixed). */
export function dominantBrand(html: string, title = ""): string | null {
  const text = `${title} ${title} ${stripTags(html)}`;
  const counts = Object.keys(BRAND_ALIASES).map((slug) => ({
    slug,
    n: (text.match(brandRegex(slug)) || []).length,
  }));
  counts.sort((a, b) => b.n - a.n);
  const [top, second] = counts;
  if (!top || top.n < 2) return null;
  if (second && second.n * 2 > top.n) return null;
  return top.slug;
}

type Rule = { page: BrandFlavorPage; re: RegExp };

function buildRules(mainBrand: string | null): Rule[] {
  const rules: Rule[] = [];
  for (const page of BRAND_FLAVOR_PAGES) {
    const brands = (BRAND_ALIASES[page.brandSlug] || []).map(phrase).join("|");
    const flavors = flavorWords(page).map(phrase).join("|");
    const parts = [`(?:${brands})${SPACE}(?:${flavors})`, `(?:${flavors})${SPACE}(?:${brands})`];
    // In an article about this brand, the flavor name alone is enough.
    if (mainBrand === page.brandSlug) parts.push(`(?:${flavors})`);
    rules.push({ page, re: new RegExp(boundary(parts.join("|")), "i") });
  }
  // Longer flavor names first, so "Iced Blue Dragon" wins over shorter ones.
  return rules.sort((a, b) => b.page.flavorName.length - a.page.flavorName.length);
}

/** Add links to brand+flavor pages inside article HTML. */
export function linkifyBrandFlavors(html: string, title = ""): string {
  if (!html) return html;
  const rules = buildRules(dominantBrand(html, title));
  const used = new Set<string>();
  let added = 0;

  // Split into tags and text; skip text inside <a>, headings, scripts, styles.
  const tokens = html.split(/(<[^>]+>)/g);
  const skip: string[] = [];
  const SKIP_TAGS = /^(a|h[1-6]|script|style|button|code|pre)$/i;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok) continue;
    if (tok.startsWith("<")) {
      const m = tok.match(/^<\s*(\/)?\s*([a-zA-Z0-9]+)/);
      if (m && SKIP_TAGS.test(m[2])) {
        if (m[1]) {
          const idx = skip.lastIndexOf(m[2].toLowerCase());
          if (idx >= 0) skip.splice(idx, 1);
        } else if (!/\/>$/.test(tok)) {
          skip.push(m[2].toLowerCase());
        }
      }
      continue;
    }
    if (skip.length || added >= MAX_LINKS) continue;

    let text = tok;
    for (const { page, re } of rules) {
      if (added >= MAX_LINKS) break;
      const key = brandFlavorPath(page);
      if (used.has(key)) continue;
      const m = re.exec(text);
      if (!m) continue;
      const before = text.slice(0, m.index);
      const after = text.slice(m.index + m[0].length);
      // Placed as a marker (index into BRAND_FLAVOR_PAGES) so later rules
      // can't match inside it.
      text = `${before}\u0000${BRAND_FLAVOR_PAGES.indexOf(page)}\u0001${m[0]}\u0002${after}`;
      used.add(key);
      added++;
    }
    tokens[i] = text.replace(/\u0000(\d+)\u0001([^\u0002]+)\u0002/g, (_s, idx, label) => {
      const p = BRAND_FLAVOR_PAGES[Number(idx)];
      return `<a href="${brandFlavorPath(p)}" title="${p.brandName} ${p.flavorName} - all models">${label}</a>`;
    });
  }
  return tokens.join("");
}

/** Landing pages for the "Shop by flavor" block under an article. */
export function pickFlavorPagesForArticle(html: string, title = "", limit = 8): {
  heading: string;
  pages: BrandFlavorPage[];
} {
  const main = dominantBrand(html, title);
  if (main) {
    const pages = BRAND_FLAVOR_PAGES.filter((p) => p.brandSlug === main);
    return { heading: `Shop ${pages[0]?.brandName ?? ""} by Flavor`, pages: pages.slice(0, limit) };
  }
  // Mixed or general article: brands interleaved, starting at a different
  // flavor for each article, so every landing page gets links.
  const perBrand = new Map<string, BrandFlavorPage[]>();
  for (const p of BRAND_FLAVOR_PAGES) {
    const list = perBrand.get(p.brandSlug) || [];
    list.push(p);
    perBrand.set(p.brandSlug, list);
  }
  const interleaved: BrandFlavorPage[] = [];
  const lists = Array.from(perBrand.values());
  const longest = Math.max(...lists.map((l) => l.length));
  for (let round = 0; round < longest; round++) {
    for (const list of lists) if (list[round]) interleaved.push(list[round]);
  }
  let hash = 0;
  for (const ch of title || html.slice(0, 200)) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const start = hash % interleaved.length;
  const picked: BrandFlavorPage[] = [];
  for (let i = 0; i < interleaved.length && picked.length < limit; i++) {
    picked.push(interleaved[(start + i) % interleaved.length]);
  }
  return { heading: "Popular Vape Flavors", pages: picked };
}
