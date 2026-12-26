export const revalidate = 3600;
export const dynamicParams = false;

import { prisma } from "@/lib/prisma";
import { calcSubscriptionPrice, SUBSCRIPTION_FREQUENCIES } from "@/lib/nmi";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { BrandFaq } from "@/components/BrandPage/BrandFaq";
import BrandProductCard from "@/components/BrandPage/BrandProductCard";
import Image from "next/image";
import { r2src } from "@/lib/r2-image";
import { BRAND_BLURBS } from "@/lib/brand-blurbs";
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
    include: {
      images: { take: 1, orderBy: { position: "asc" } },
      productPuffs: { include: { puffs: true } },
      Nicotine: true,
      Review: { where: { isApproved: true }, select: { rating: true } },
    },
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

type FlavorProduct = Awaited<ReturnType<typeof getFlavorProducts>>["products"][number];

/** Puff count of a product as a number (for sorting) and label. */
function puffInfo(p: FlavorProduct) {
  const raw = p.productPuffs?.[0]?.puffs?.name || "";
  const n = Number(raw.replace(/[^0-9]/g, ""));
  return { n: Number.isFinite(n) && n > 0 ? n : 0, label: n > 0 ? `${n.toLocaleString("en-US")}` : "-" };
}


/** Other in-stock flavors on the same devices (shown as "Related products"). */
async function getRelatedProducts(brandId: string, cfg: BrandFlavorPage, current: FlavorProduct[]) {
  const labels = Array.from(new Set(current.map((p) => modelLabel(p.name, cfg)).filter((l) => l.length >= 2)));
  if (!labels.length) return { labels, related: [] as FlavorProduct[] };
  const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // also try the label without a leading maker word ("Geek Raz TN9000" -> "Raz TN9000")
  const variants = Array.from(new Set(labels.flatMap((l) => [l, l.replace(/^(geek|geek vape)\s+/i, "")]))).filter((l) => l.length >= 2);
  const res = variants.map((l) => new RegExp(`(^|[^a-z0-9])${esc(l.toLowerCase())}([^a-z0-9]|$)`));
  const candidates = await prisma.product.findMany({
    where: {
      brandId,
      isArchived: false,
      stockStatus: "INSTOCK",
      id: { notIn: current.map((p) => p.id) },
    },
    include: {
      images: { take: 1, orderBy: { position: "asc" } },
      productPuffs: { include: { puffs: true } },
      Nicotine: true,
      Review: { where: { isApproved: true }, select: { rating: true } },
    },
    orderBy: { name: "asc" },
  });
  const seen = new Set<string>();
  const related = candidates
    .filter((p) => res.some((r) => r.test(p.name.toLowerCase())))
    .filter((p) => !/pack\s*of\s*10/i.test(p.name))
    .filter((p) => !cfg.match.some((m) => p.name.toLowerCase().startsWith(m)))
    .filter((p) => {
      const k = p.name.trim().toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, 8);
  return { labels, related: related as unknown as FlavorProduct[] };
}

function stockLabel(status?: string | null) {
  if (status === "INSTOCK") return "In stock";
  if (status === "PREORDER") return "Pre-order";
  return "Pre-order";
}

const fmt = (n: number) => `$${n.toFixed(2)}`;
/** "From" price shown in titles: lowest price with the best (weekly) subscription discount */
const WEEKLY_DISCOUNT = SUBSCRIPTION_FREQUENCIES[0].discountPct;
const subFrom = (n: number) => calcSubscriptionPrice(n, WEEKLY_DISCOUNT);

function buildTitle(name: string, count: number, minPrice: number | null) {
  const options = [
    count > 1 && minPrice !== null ? `${name} Vape: ${count} Models From ${fmt(minPrice)} | GetSmoke` : "",
    minPrice !== null ? `${name} Vape From ${fmt(minPrice)} | GetSmoke` : "",
    count > 1 && minPrice !== null ? `${name}: ${count} Models From ${fmt(minPrice)}` : "",
    minPrice !== null ? `${name} Vape From ${fmt(minPrice)}` : "",
    `${name} Vape - All Models | GetSmoke`,
    `${name} Vape - All Models`,
  ].filter(Boolean);
  return options.find((t) => t.length <= 60) || options[options.length - 1];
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
  const name = `${cfg.brandName} ${cfg.flavorName}`;
  const title = buildTitle(name, products.length, Number.isFinite(minPrice) ? subFrom(minPrice) : null);
  const maxPuffs = Math.max(0, ...products.map((p) => puffInfo(p).n));

  const parts = [
    products.length > 1
      ? `Compare ${products.length === 2 ? "both" : `all ${products.length}`} ${name} vapes side by side: puffs, nicotine and price.`
      : `${name} disposable vape at GetSmoke.`,
  ];
  if (Number.isFinite(minPrice)) parts.push(`From ${fmt(subFrom(minPrice))} with a weekly subscription (${WEEKLY_DISCOUNT}% off).`);
  if (maxPuffs > 0) parts.push(`Up to ${maxPuffs.toLocaleString("en-US")} puffs.`);
  parts.push(inStock.length ? "In stock, fast US shipping." : "Pre-order now, fast US shipping.");
  parts.push("21+ only.");
  let description = "";
  for (const p of parts) if ((description + " " + p).trim().length <= 160) description = (description + " " + p).trim();

  return {
    title,
    description,
    alternates: { canonical: url },
    // Always indexable: out-of-stock flavors stay listed as pre-order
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
  const { labels: relatedLabels, related: relatedProducts } = await getRelatedProducts(brand.id, cfg, products);

  const name = `${cfg.brandName} ${cfg.flavorName}`;
  const inStock = products.filter((p) => p.stockStatus === "INSTOCK");
  const models = Array.from(new Set(products.map((p) => modelLabel(p.name, cfg)).filter(Boolean)));
  const inStockModels = Array.from(new Set(inStock.map((p) => modelLabel(p.name, cfg)).filter(Boolean)));
  const prices = (inStock.length ? inStock : products).map((p) => p.currentPrice);
  const minPrice = prices.length ? Math.min(...prices) : null;
  const maxPrice = prices.length ? Math.max(...prices) : null;
  const updated = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const rows = products.map((p) => ({
    p,
    model: modelLabel(p.name, cfg) || p.name,
    puffs: puffInfo(p),
    nicotine: p.Nicotine?.name || "-",
  }));
  const cheapest = rows.length ? rows.reduce((a, b) => (b.p.currentPrice < a.p.currentPrice ? b : a)) : null;
  const mostPuffs = rows.filter((r) => r.puffs.n > 0).sort((a, b) => b.puffs.n - a.puffs.n)[0] || null;
  const ratings = products.flatMap((p) => p.Review.map((r) => r.rating));
  const avgRating = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null;
  const quickAnswer = [
    rows.length > 1
      ? `${name} is available at GetSmoke in ${rows.length} devices: ${models.join(", ")}.`
      : rows.length === 1
        ? `${name} is available at GetSmoke as the ${rows[0].model}.`
        : `${name} is not listed right now.`,
    cheapest ? `The lowest price is ${fmt(cheapest.p.currentPrice)} (${cheapest.model}).` : "",
    mostPuffs && rows.length > 1 ? `The most puffs: ${mostPuffs.model}, up to ${mostPuffs.puffs.label} puffs.` : "",
    inStock.length ? `${inStock.length} of them are in stock and ship fast from the USA.` : "All of them can be pre-ordered now.",
  ].filter(Boolean).join(" ");
  const relatedPages = (cfg.related ?? [])
    .map(([b, f]) => getBrandFlavorPage(b, f))
    .filter((x): x is BrandFlavorPage => Boolean(x));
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
    ...(rows.length > 1
      ? [
          {
            question: `Which ${name} vape should I buy?`,
            answer: `${cheapest ? `For the lowest price, the ${cheapest.model} at ${fmt(cheapest.p.currentPrice)}. ` : ""}${mostPuffs ? `For the longest-lasting device, the ${mostPuffs.model} with up to ${mostPuffs.puffs.label} puffs. ` : ""}All ${rows.length} devices are compared in the table on this page.`,
          },
        ]
      : []),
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
        itemListElement: rows.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: r.p.name,
            url: `${SITE_URL}/product/${r.p.slug}`,
            ...(r.p.images[0]?.url ? { image: r.p.images[0].url } : {}),
            brand: { "@type": "Brand", name: brand.name },
            offers: {
              "@type": "Offer",
              price: r.p.currentPrice.toFixed(2),
              priceCurrency: "USD",
              availability:
                r.p.stockStatus === "INSTOCK" ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
              url: `${SITE_URL}/product/${r.p.slug}`,
            },
            ...(r.p.Review.length
              ? {
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: (r.p.Review.reduce((a, b) => a + b.rating, 0) / r.p.Review.length).toFixed(1),
                    reviewCount: r.p.Review.length,
                  },
                }
              : {}),
          },
        })),
      }
    : null;
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${name} Disposable Vapes`,
    url: pageUrl,
    description: quickAnswer,
    dateModified: new Date().toISOString().slice(0, 10),
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: "GetSmoke", url: SITE_URL },
    about: { "@type": "Brand", name: brand.name },
    publisher: { "@type": "Organization", name: "GetSmoke", url: SITE_URL },
  };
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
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

        <section
          className="text-white py-10 md:py-14 mt-4"
          style={{ background: `linear-gradient(120deg, #08093a 0%, ${cfg.colors?.[0] ?? "#111827"} 55%, ${cfg.colors?.[1] ?? "#000000"} 100%)` }}
        >
          <div className="w-11/12 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block bg-[#ffdd00] text-[#08093a] font-bold text-xs md:text-sm px-3 py-1 rounded-lg mb-4 uppercase">{cfg.brandName}</span>
              <h1 className="font-unbounded font-bold text-3xl md:text-4xl lg:text-5xl mb-4">{name}</h1>
              <p className="text-gray-100 text-sm md:text-base max-w-xl leading-relaxed">
                {products.length > 1
                  ? `${cfg.flavorName} in ${products.length} ${cfg.brandName} devices${minPrice !== null && maxPrice !== null ? `, $${minPrice.toFixed(2)}${maxPrice > minPrice ? `–$${maxPrice.toFixed(2)}` : ""}` : ""}.`
                  : `${cfg.brandName} ${cfg.flavorName} disposable vape.`}{" "}
                {inStock.length ? `${inStock.length} in stock with fast US shipping.` : "Available for pre-order."}
              </p>
              {minPrice !== null && (
                <p className="text-gray-200 text-xs mt-3">
                  Subscribe weekly and save {WEEKLY_DISCOUNT}%: from {fmt(subFrom(minPrice))} per device.
                </p>
              )}
              {avgRating !== null && (
                <p className="text-gray-200 text-xs mt-2">
                  Rated {avgRating.toFixed(1)}/5 by {ratings.length} GetSmoke customer{ratings.length > 1 ? "s" : ""}
                </p>
              )}
            </div>
            {(inStock[0] ?? products[0])?.images[0]?.url && (
              <Link
                href={`/product/${(inStock[0] ?? products[0]).slug}`}
                className="shrink-0 bg-white rounded-3xl shadow-2xl p-3 w-56 md:w-72 rotate-2 hover:rotate-0 transition-transform"
              >
                <div className="relative w-full" style={{ paddingTop: "100%" }}>
                  <Image
                    src={r2src((inStock[0] ?? products[0]).images[0].url)}
                    alt={`${name} ${modelLabel((inStock[0] ?? products[0]).name, cfg)}`.trim()}
                    fill
                    priority
                    sizes="(max-width: 768px) 224px, 288px"
                    className="object-contain"
                  />
                </div>
              </Link>
            )}
          </div>
        </section>

        <section className="w-11/12 max-w-4xl mx-auto mt-8">
          <div className="rounded-2xl border-2 border-black p-5 md:p-6">
            <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Quick answer · Updated {updated}</p>
            <p className="text-sm md:text-base leading-relaxed text-gray-900">{quickAnswer}</p>
          </div>
        </section>

        {rows.length > 1 && (
          <section className="w-11/12 max-w-4xl mx-auto mt-10">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-4 text-center">
              {name} Vapes Compared
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-black">
                    <th scope="col" className="py-2 pr-3">Device</th>
                    <th scope="col" className="py-2 pr-3">Puffs</th>
                    <th scope="col" className="py-2 pr-3">Nicotine</th>
                    <th scope="col" className="py-2 pr-3">Price</th>
                    <th scope="col" className="py-2">Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.p.id} className="border-b border-gray-200">
                      <td className="py-2 pr-3 font-semibold">
                        <Link href={`/product/${r.p.slug}`} className="underline hover:text-[#fe3500]">
                          {r.model.toLowerCase().startsWith(cfg.brandName.toLowerCase()) ? r.model : `${cfg.brandName} ${r.model}`}
                        </Link>
                      </td>
                      <td className="py-2 pr-3">{r.puffs.label}</td>
                      <td className="py-2 pr-3">{r.nicotine}</td>
                      <td className="py-2 pr-3">{fmt(r.p.currentPrice)}</td>
                      <td className="py-2">{stockLabel(r.p.stockStatus)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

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
            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              {products.map((product) => (
                <div key={product.id} className="w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.85rem)] lg:w-[calc(25%-0.95rem)]">
                  <BrandProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </section>

        {relatedProducts.length > 0 && (
          <section className="w-11/12 mx-auto mt-14">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-3 text-center">
              Related Products: More {relatedLabels.slice(0, 2).join(" / ")} Flavors
            </h2>
            <p className="text-gray-600 text-sm text-center max-w-2xl mx-auto mb-8">
              Other in-stock flavors on the same {relatedLabels.length > 1 ? "devices" : "device"} as {name}, if you want to compare or mix flavors in one order.
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              {relatedProducts.map((product) => (
                <div key={product.id} className="w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.85rem)] lg:w-[calc(25%-0.95rem)]">
                  <BrandProductCard product={product} />
                </div>
              ))}
            </div>
          </section>
        )}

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

        {cfg.guide?.map((g) => (
          <section key={g.heading} className="w-11/12 max-w-3xl mx-auto mt-12">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-5 text-center">{g.heading}</h2>
            <div className="space-y-4">
              {g.paragraphs.map((para, i) => (
                <p key={i} className="text-gray-700 text-sm md:text-base leading-relaxed">{para}</p>
              ))}
            </div>
          </section>
        ))}

        {rows.length > 0 && (
          <section className="w-11/12 max-w-3xl mx-auto mt-12">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-5 text-center">{name} at a Glance</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
              <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Brand</dt><dd className="font-semibold">{cfg.brandName}</dd></div>
              <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Flavor</dt><dd className="font-semibold">{cfg.flavorName}</dd></div>
              <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Devices</dt><dd className="font-semibold text-right">{models.join(", ")}</dd></div>
              {minPrice !== null && maxPrice !== null && (
                <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Price</dt><dd className="font-semibold">{maxPrice > minPrice ? `${fmt(minPrice)} - ${fmt(maxPrice)}` : fmt(minPrice)}</dd></div>
              )}
              {mostPuffs && (
                <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Most puffs</dt><dd className="font-semibold">{mostPuffs.puffs.label}</dd></div>
              )}
              <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Availability</dt><dd className="font-semibold">{inStock.length ? `${inStock.length} in stock` : "Pre-order"}</dd></div>
              <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Age</dt><dd className="font-semibold">21+ only</dd></div>
              <div className="flex justify-between border-b border-gray-200 pb-2"><dt className="text-gray-500">Weekly subscription</dt><dd className="font-semibold">{WEEKLY_DISCOUNT}% off</dd></div>
            </dl>
          </section>
        )}

        {BRAND_BLURBS[cfg.brandSlug] && (
          <section className="w-11/12 max-w-3xl mx-auto mt-12">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-5 text-center">{BRAND_BLURBS[cfg.brandSlug].heading}</h2>
            <div className="space-y-4">
              {BRAND_BLURBS[cfg.brandSlug].paragraphs.map((para, i) => (
                <p key={i} className="text-gray-700 text-sm md:text-base leading-relaxed">{para}</p>
              ))}
            </div>
          </section>
        )}

        {relatedPages.length > 0 && (
          <section className="w-11/12 max-w-4xl mx-auto mt-12 text-center">
            <h2 className="font-unbounded font-bold text-xl md:text-2xl mb-6">Similar Flavors to Try</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {relatedPages.map((r) => (
                <Link
                  key={`${r.brandSlug}-${r.flavorSlug}`}
                  href={brandFlavorPath(r)}
                  className="border-2 border-black rounded-full px-4 py-2 text-xs md:text-sm font-bold hover:border-[#fe3500]"
                >
                  {r.brandName} {r.flavorName}
                </Link>
              ))}
            </div>
          </section>
        )}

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
