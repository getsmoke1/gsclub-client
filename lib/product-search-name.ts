/**
 * Product names in the shop are written "flavor first":
 *   "Georgia Peach RAZ LTX 25000 Disposable Vape", "Black Ice - HQD Miracle".
 * People search "brand + flavor": "raz georgia peach", "hqd black ice".
 * searchStyleName() rewrites a product name into that order for the page
 * title and H1:  { brand: "RAZ", flavor: "Georgia Peach", model: "LTX 25000" }.
 * Returns null when the name can't be split safely (packs, kits without a
 * flavor, names without the brand) — callers then keep the original name.
 */

const BRAND_DISPLAY: Record<string, string> = {
  raz: "RAZ",
  fume: "Fume",
  hqd: "HQD",
  "geek bar": "Geek Bar",
  geekbar: "Geek Bar",
  foger: "Foger",
  "lost mary": "Lost Mary",
  "juicy bar": "Juicy Bar",
  flum: "Flum",
  "off stamp": "Off Stamp",
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export type SearchStyleName = { brand: string; flavor: string; model: string };

export function searchStyleName(name: string, brandName?: string | null): SearchStyleName | null {
  if (!name || !brandName) return null;
  if (/pack\s*of|\bbundle\b|\b\d+\s*pk\b|\bbattery\b|\bdevice\b/i.test(name)) return null;

  const key = brandName.trim().toLowerCase();
  const brand = BRAND_DISPLAY[key] || brandName.trim();
  const variants = Array.from(new Set([key, key.replace(/\s+/g, ""), key.replace(/\s+/g, " ")]));
  const re = new RegExp(`(?<![A-Za-z0-9])(?:${variants.map((v) => esc(v).replace(/ /g, "\\s*")).join("|")})(?![A-Za-z0-9])`, "i");
  const m = re.exec(name);
  if (!m || m.index === 0) return null;

  let flavor = name
    .slice(0, m.index)
    .replace(/[\s\-–—|:,+]+$/, "")
    .trim();
  // "Georgia Peach - Geek Vape RAZ TN9000": flavor is the part before " - "
  let prefix = "";
  const dash = flavor.search(/\s[-–—]\s/);
  if (dash > 0) {
    prefix = flavor.slice(dash).replace(/^[\s\-–—]+/, "").trim();
    flavor = flavor.slice(0, dash).trim();
  }
  const model = `${prefix} ${name.slice(m.index + m[0].length)}`
    .replace(/\b(disposable\s+vapes?|disposable|e-?cig(arette)?s?)\b/gi, "")
    .replace(/\s+vapes?\s*$/i, "")
    .replace(/\b(\d[\d,]*)\s*puffs\b/gi, "$1")
    .replace(/^[\s\-–—|:,]+|[\s\-–—|:,]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!flavor || flavor.length > 40 || !/[a-z]/i.test(flavor)) return null;
  // A "flavor" that is really the brand or a model word means the name is unusual.
  if (flavor.toLowerCase().includes(key)) return null;
  return { brand, flavor, model };
}

/** "RAZ Georgia Peach LTX 25000 - 25,000 Puffs | GetSmoke", trimmed to ~60 chars. */
export function searchStyleTitle(n: SearchStyleName, puffs?: number | null) {
  let base = `${n.brand} ${n.flavor}${n.model ? ` ${n.model}` : ""}`;
  // "LTX 25000" -> "LTX 25000 Puffs" when the puff count is already in the model name
  if (!puffs && /\b\d{4,6}$/.test(n.model)) base += " Puffs";
  const hasPuffNumber = puffs ? new RegExp(`\\b${puffs}\\b`).test(n.model.replace(/,/g, "")) : true;
  const puffText = puffs && puffs > 0 ? `${puffs.toLocaleString("en-US")} Puffs` : "";
  const options = [
    puffText && !hasPuffNumber ? `${base} - ${puffText} | GetSmoke` : "",
    puffText && hasPuffNumber ? `${base} Puffs | GetSmoke` : "",
    `${base} | GetSmoke`,
    puffText && !hasPuffNumber ? `${base} - ${puffText}` : "",
    base,
  ].filter(Boolean);
  return options.find((t) => t.length <= 60) || base;
}
