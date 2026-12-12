import Link from "next/link";
import { findBrandFlavorPageForProduct, brandFlavorPath } from "@/lib/brand-flavor-pages";

/**
 * On a product page: a link to the "brand + flavor" page that groups every
 * device of this brand in the same flavor (e.g. all HQD Black Ice models).
 * Renders nothing when the product has no such page.
 */
export default function BrandFlavorLink({
  productName,
  brandSlug,
}: {
  productName: string;
  brandSlug?: string | null;
}) {
  const page = findBrandFlavorPageForProduct(productName, brandSlug);
  if (!page) return null;

  return (
    <div style={{ maxWidth: "860px", margin: "0 auto", padding: "8px 16px 0" }}>
      <Link
        href={brandFlavorPath(page)}
        className="block border-2 border-black rounded-2xl px-4 py-3 text-center text-sm font-bold hover:border-[#fe3500]"
      >
        See all {page.brandName} {page.flavorName} models →
      </Link>
    </div>
  );
}
