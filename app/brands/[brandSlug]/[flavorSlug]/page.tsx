export const revalidate = 3600;
export const dynamicParams = false;

import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { BrandFaq } from "@/components/BrandPage/BrandFaq";
import BrandProductCard from "@/components/BrandPage/BrandProductCard";
import {
  BRAND_FLAVOR_PAGES,
  getBrandFlavorPage,
  getBrandFlavorPagesForBrand,
  productMatchesFlavorPage,
  brandFlavorPath,
  type BrandFlavorPage,
} from "@/lib/brand-flavor-pages";

type Props = { params: Promise<{ brandSlug: string; flavorSlug: string }> };

const SITE_URL = "https://getsmoke.com";

export function generateStaticParams() {
  return BRAND_FLAVOR_PAGES.map((p) => ({ brandSlug: p.brandSlug, flavorSlug: p.flavorSlug }));
}

const STOCK_ORDER: Record<string, number> = { INSTOCK: 0, PREORDER: 1, OUTOFSTOCK: 2 };

async function getFlavorProducts(cfg: BrandFlavorPage) {
  const brand = await prisma.brand.findFirst({
    where: { slug: cfg.brandSlug },
    select: { id: true, name: true, slug: true },
  });
  if (!brand) return { brand: null, products: [] };

  const candidates = await prisma.product.findMany({
    where: {
      brandId: brand.id,
      isArchived: false,
      OR: cfg.match.map((m) => ({ name: { startsWith: m, mode: "insensitive" as const } })),
    },
    include: { images: { take: 1, orderBy: { position: "asc" } } },
    orderBy: { name: "asc" },
  });

  const products = candidates
    .filter((p) => productMatchesFlavorPage(p.name, cfg))
    .filter((p) => !/pack\s*of\s*10/i.test(p.name))
    .sort(
      (a, b) =>
        (STOCK_ORDER[a.stockStatus ?? "OUTOFSTOCK"] ?? 3) -
          (STOCK_ORDER[b.stockStatus ?? "OUTOFSTOCK"] ?? 3) || a.currentPrice - b.currentPrice
    );

  return { brand, products };
}

/** "Pulse 2", "LTX 25000" … the part of a product name that names the device. */
function modelLabel(productName: string, cfg: BrandFlavorPage) {
  let n = productName;
  for (const m of cfg.match) {
    const re = new RegExp(`^${m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
    if (re.test(n)) {
      n = n.replace(re, "");
      break;
    }
  }
  return n
    .replace(/disposable vape|disposable|vape\b/gi, "")
    .replace(/^[\s\-–+|:]+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brandSlug, flavorSlug } = await params;
  const cfg = getBrandFlavorPage(brandSlug, flavorSlug);
  if (!cfg) notFound();

  const { products } = await getFlavorProducts(cfg);
  const inStock = products.filter((p) => p.stockStatus === "INSTOCK");
  const minPrice = (inStock.length ? inStock : products).reduce(
    (m, p) => Math.min(m, p.currentPrice),
    Infinity
  );

  const url = `${SITE_URL}${brandFlavorPath(cfg)}`;
  let title = `${cfg.brandName} ${cfg.flavorName} Vape - All Models | GetSmoke`;
  if (title.length > 60) title = `${cfg.brandName} ${cfg.flavorName} Vape - All Models`;

  const parts = [`Shop ${cfg.brandName} ${cfg.flavorName} at GetSmoke`];
  if (products.length > 1) parts[0] += ` in ${products.length} devices`;
  parts[0] += ".";
  if (Number.isFinite(minPrice)) parts.push(`From $${minPrice.toFixed(2)}.`);
  parts.push(inStock.length ? "In stock, fast US shipping." : "Pre-order available, fast US shipping.");
  parts.push("21+.");
  let description = "";
  for (const p of parts) if ((description + " " + p).trim().length <= 160) description = (description + " " + p).trim();

  return {
    title,
    description,
    alternates: { canonical: url },
    // A page with nothing to buy is not worth showing in search
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "GetSmoke",
      type: "website",
      images: products[0]?.images[0]?.url
        ? [{ url: products[0].images[0].url, width: 800, height: 800, alt: `${cfg.brandName} ${cfg.flavorName}` }]
        : [{ url: "/og-default.jpg", width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function BrandFlavorLandingPage({ params }: Props) {
  const { brandSlug, flavorSlug } = await params;
  const cfg = getBrandFlavorPage(brandSlug, flavorSlug);
  if (!cfg) notFound();

  const { brand, products } = await getFlavorProducts(cfg);
  if (!brand) notFound();

  const name = `${cfg.brandName} ${cfg.flavorName}`;
  const inStock = products.filter((p) => p.stockStatus === "INSTOCK");
  const models = Array.from(new Set(products.map((p) => modelLabel(p.name, cfg)).filter(Boolean)));
  const inStockModels = Array.from(new Set(inStock.map((p) => modelLabel(p.name, cfg)).filter(Boolean)));
  const prices = (inStock.length ? inStock : products).map((p) => p.currentPrice);
  const minPrice = prices.length ? Math.min(...prices) : null;
  const maxPrice = prices.length ? Math.max(...prices) : null;
  const siblings = getBrandFlavorPagesForBrand(cfg.brandSlug).filter((p) => p.flavorSlug !== cfg.flavorSlug);

  const faqs = [
    {
      question: `What does ${name} taste like?`,
      answer: cfg.taste[0],
    },
    {
      question: `Which ${cfg.brandName} devices come in ${cfg.flavorName}?`,
      answer: models.length
        ? `At GetSmoke, ${cfg.flavorName} is listed for these ${cfg.brandName} devices: ${models.join(", ")}.`
        : `${cfg.flavorName} is currently not listed for any ${cfg.brandName} device at GetSmoke.`,
    },
    {
      question: `Is ${name} in stock?`,
      answer: inStockModels.length
        ? `Yes. Right now ${name} is in stock for ${inStockModels.join(", ")}${minPrice !== null ? `, from $${minPrice.toFixed(2)}` : ""}. Orders ship fast across the USA.`
        : `${name} is available for pre-order right now. Place your order and we will ship it as soon as the next batch arrives; if it is delayed, we will offer you another flavor or store credit.`,
    },
    {
      question: `Who can buy ${name}?`,
      answer: `Only adults 21 and older. GetSmoke verifies age at checkout and an adult signature may be required on delivery. ${cfg.brandName} vapes contain nicotine, which is an addictive chemical.`,
    },
  ];

  const pageUrl = `${SITE_URL}${brandFlavorPath(cfg)}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_URL}/brands` },
      { "@type": "ListItem", position: 3, name: brand.name, item: `${SITE_URL}/brands/${cfg.brandSlug}` },
      { "@type": "ListItem", position: 4, name: cfg.flavorName, item: pageUrl },
    ],
  };
  const itemListSchema = products.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${name} disposable vapes`,
        url: pageUrl,
        numberOfItems: products.length,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: `${SITE_URL}/product/${p.slug}`,
        })),
      }
    : null;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {itemListSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="font-unbounded pb-16">
        <nav className="w-11/12 mx-auto pt-6 pb-2 text-xs text-gray-500 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link href="/brands" className="hover:underline">Brands</Link>
          <span>/</span>
          <Link href={`/brands/${cfg.brandSlug}`} className="hover:underline">{brand.name}</Link>
          <span>/</span>
          <span className="text-gray-800">{cfg.flavorName}</span>
        </nav>

        <section className="bg-black text-white text-center py-12 px-6 mt-4">
          <h1 className="font-unbounded font-bold text-3xl md:text-4xl lg:text-5xl mb-4">{name}</h1>
          <p className="text-gray-200 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {products.length > 1
              ? `${cfg.flavorName} in ${products.length} ${cfg.brandName} devices${minPrice !== null && maxPrice !== null ? `, $${minPrice.toFixed(2)}${maxPrice > minPrice ? `–$${maxPrice.toFixed(2)}` : ""}` : ""}.`
              : `${cfg.brandName} ${cfg.flavorName} disposable vape.`}{" "}
            {inStock.length ? `${inStock.length} in stock with fast US shipping.` : "Available for pre-order."}
          </p>
        </section>

        <section className="w-11/12 mx-auto mt-10">
          <h2 className="font-unbounded font-bold text-2xl md:text-3xl mb-8 text-center">
            Buy {name}
          </h2>
          {products.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No {name} devices are listed right now.{" "}
              <Link href={`/brands/${cfg.brandSlug}`} className="underline">See all {brand.name} vapes</Link>.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {products.map((product) => (
                <BrandProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        <section className="w-11/12 max-w-3xl mx-auto mt-14">
          <h2 className="font-unbounded font-bold text-2xl md:text-3xl mb-6 text-center">
            What {name} Tastes Like
          </h2>
          <div className="space-y-4">
            {cfg.taste.map((para, i) => (
              <p key={i} className="text-gray-700 text-sm md:text-base leading-relaxed">{para}</p>
            ))}
            {models.length > 1 && (
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                The flavor is the same idea across devices; what changes is the hardware: puff count,
                battery and screen. At GetSmoke you can get {name} in {models.join(", ")}.
              </p>
            )}
          </div>
        </section>

        {siblings.length > 0 && (
          <section className="w-11/12 max-w-4xl mx-auto mt-14 text-center">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-6">
              More {brand.name} Flavors
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {siblings.map((s) => (
                <Link
                  key={s.flavorSlug}
                  href={brandFlavorPath(s)}
                  className="border-2 border-black rounded-full px-4 py-2 text-xs md:text-sm font-bold hover:border-[#fe3500]"
                >
                  {brand.name} {s.flavorName}
                </Link>
              ))}
              <Link
                href={`/brands/${cfg.brandSlug}`}
                className="border-2 border-black rounded-full px-4 py-2 text-xs md:text-sm font-bold hover:border-[#fe3500]"
              >
                All {brand.name} vapes
              </Link>
            </div>
          </section>
        )}

        <div className="mt-14">
          <BrandFaq title={`${name} FAQs`} faqs={faqs} />
        </div>
      </main>
    </>
  );
}
