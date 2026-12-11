export const revalidate = 300; // ISR: revalidate homepage every 5 minutes
import HomePage from "@/components/HomePage/HomePage";
import BrandCircles from "@/components/HomePage/BrandCircles";
import { getSEOData } from "@/lib/seo";
import { buildSeoMetadata } from "@/lib/canonical";
import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Product } from "@/types/product";

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getSEOData("/");
  const meta = buildSeoMetadata(seoData, "/");
  // Fallback share image for the homepage (was missing og:image)
  if (!meta.openGraph?.images) {
    meta.openGraph = {
      ...(meta.openGraph ?? {}),
      images: [{ url: "https://getsmoke.com/og-default.jpg", width: 1200, height: 630, alt: "GetSmoke - Premium Disposable Vapes" }],
    };
  }
  return meta;
}

export default async function Home() {
  // Prefetch first 30 products server-side - eliminates loading skeleton on homepage
  const rawProducts = await prisma.product.findMany({
    where: {
      productType: "VAPES",
      isArchived: false,
      name: { contains: "pack", mode: "insensitive" },
    },
    include: {
      images: { take: 1 },
      brand: true,
      flavor: true,
      Nicotine: true,
      productPuffs: { include: { puffs: true } },
      productFlavors: { include: { flavor: true } },
    },
    take: 30,
    orderBy: { name: "asc" },
  });

  // Prefetch newest 4 products server-side - eliminates skeleton on NEWEST IN tab
  const rawNewest = await prisma.product.findMany({
    where: { isArchived: false },
    include: {
      images: { take: 1 },
      brand: true,
      flavor: true,
      Nicotine: true,
      productPuffs: { include: { puffs: true } },
      productFlavors: { include: { flavor: true } },
    },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  // Prefetch bundle deals (pack products)
  const rawBundles = await prisma.product.findMany({
    where: { productType: "VAPES", isArchived: false, name: { contains: "pack", mode: "insensitive" } },
    include: { images: { take: 1 }, brand: true },
    take: 20,
    orderBy: { name: "asc" },
  });

  const initialProducts = rawProducts.map((p) => ({
    ...p,
    puffs: p.productPuffs.map((pp) => ({ ...pp.puffs, puffDesc: pp.puffDesc })),
  })) as unknown as Product[];

  const newestProducts = rawNewest.map((p) => ({
    ...p,
    puffs: p.productPuffs.map((pp) => ({ ...pp.puffs, puffDesc: pp.puffDesc })),
  })) as unknown as Product[];

  const bundleProducts = rawBundles.map((p) => ({ ...p, puffs: [] }));




  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "GetSmoke - Best Disposable Vapes Online",
    "url": "https://getsmoke.com",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".speakable-hero", "meta[name='description']"]
    }
  };

  // LocalBusiness Schema - signals GetSmoke = US retailer in Florida to Google Knowledge Graph
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["OnlineStore", "LocalBusiness"],
    name: "GetSmoke",
    description: "Shop 700+ disposable vapes online at GetSmoke. Top brands: Geek Bar Pulse 2, RAZ DC25000, HQD, Lost Mary, FUME. Free shipping on orders $89+. Ages 21+.",
    url: "https://getsmoke.com",
    logo: "https://getsmoke.com/icon-192.png",
    email: "info@getsmoke.com",
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    currenciesAccepted: "USD",
    paymentAccepted: "Credit Card",
    priceRange: "$$",
    openingHours: "Mo-Su 00:00-23:59",
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@getsmoke.com",
      contactType: "customer support",
      availableLanguage: "English",
    },
  };

    return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {/* SEO H1 - visually hidden, present in DOM for crawlers */}
      <h1 className="sr-only">GetSmoke - Premium Disposable Vapes &amp; E-Cigarettes Online</h1>
      <HomePage
        initialProducts={initialProducts}
        newestProducts={newestProducts}
        bundleProducts={bundleProducts}
        brandCircles={<BrandCircles />}
      />
    </>
  );
}
