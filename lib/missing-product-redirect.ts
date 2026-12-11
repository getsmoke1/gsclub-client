/**
 * Where to send a visitor (and Google) when a product URL no longer has a live product.
 *
 * Old product URLs keep backlinks and search history. Instead of a soft-404
 * ("Product Not Found" with status 200), we 301 them to the closest live page:
 *   1. an active product with the same name (archived duplicates such as "-2" / "-copy")
 *   2. the model page the product belonged to (models-config dbSearchQuery match)
 *   3. the brand page
 * If nothing matches, the caller returns a real 404.
 */
import { prisma } from "@/lib/prisma";
import { findModelForProduct } from "@/lib/models-config";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export async function resolveMissingProductRedirect(
  slug: string,
  archived?: { name?: string | null; brandId?: string | null } | null
): Promise<string | null> {
  try {
    // 1. Archived duplicate -> live product with the same name
    if (archived?.name) {
      const twin = await prisma.product.findFirst({
        where: {
          isArchived: false,
          name: { equals: archived.name, mode: "insensitive" },
          NOT: { slug },
        },
        select: { slug: true },
      });
      if (twin?.slug) return `/product/${twin.slug}`;
    }

    // 2. Model page, matched by product name or by the words of the slug
    const model =
      (archived?.name ? findModelForProduct(archived.name) : null) ??
      findModelForProduct(slug.replace(/-/g, " "));
    if (model) return `/models/${model.slug}`;

    // 3. Brand page
    if (archived?.brandId) {
      const brand = await prisma.brand.findUnique({
        where: { id: archived.brandId },
        select: { slug: true },
      });
      if (brand?.slug) return `/brands/${brand.slug}`;
    }
    const brands = await prisma.brand.findMany({ select: { slug: true, name: true } });
    const padded = `-${slug}-`;
    let best: string | null = null;
    let bestLen = 0;
    for (const b of brands) {
      if (!b.slug || b.slug === "other") continue;
      for (const key of [b.slug, slugify(b.name)]) {
        if (key && key.length > bestLen && padded.includes(`-${key}-`)) {
          best = b.slug;
          bestLen = key.length;
        }
      }
    }
    if (best) return `/brands/${best}`;

    // 4. Discontinued lines whose old slugs carry no brand name
    const KEYWORDS: [RegExp, string][] = [
      [/(^|-)(2-0-heavyweight|heavyweight|tyson|2-0-legend)(-|$)/, "/brands/tyson-2-0"],
      [/(^|-)(nuubez|fasta-burrst|pillow-talk|mystery-box)(-|$)/, "/vapes"],
      [/(^|-)(mfu|shisha)(-|$)/, "/hookah"],
    ];
    for (const [re, target] of KEYWORDS) if (re.test(slug)) return target;
  } catch (err) {
    console.error(`[resolveMissingProductRedirect] failed for "${slug}":`, err);
  }
  return null;
}
