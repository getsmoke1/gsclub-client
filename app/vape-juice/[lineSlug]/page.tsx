import { Metadata } from "next";
import { notFound } from "next/navigation";
import JuiceLinePage, { JuiceVariant } from "@/components/JuiceLine/JuiceLinePage";
import { getJuiceLine, juiceProductName, type JuiceLine } from "@/lib/juice-lines";
import { prisma } from "@/lib/prisma";

const SITE_URL = "https://getsmoke.com";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ lineSlug: string }> };

async function getVariants(line: JuiceLine): Promise<JuiceVariant[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { name: { contains: ` - ${line.namePrefix} `, mode: "insensitive" }, isArchived: false },
      select: { id: true, name: true, stockStatus: true, images: { take: 1, orderBy: { position: "asc" }, select: { url: true } } },
      take: 200,
    });
    const out: JuiceVariant[] = [];
    for (const f of line.flavors) {
      for (const s of line.strengths) {
        const row = rows.find((r) => r.name === juiceProductName(line, f, s.mg));
        if (row) out.push({ id: row.id, flavor: f, mg: s.mg, stockStatus: (row.stockStatus ?? "INSTOCK") as JuiceVariant["stockStatus"], image: row.images[0]?.url ?? null });
      }
    }
    return out;
  } catch (err) {
    console.error("[juice-line] error", err);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lineSlug } = await params;
  const line = getJuiceLine(lineSlug);
  if (!line) notFound();
  const url = `${SITE_URL}/vape-juice/${line.slug}`;
  return {
    title: line.seoTitle,
    description: line.seoDescription,
    alternates: { canonical: url },
    openGraph: { title: line.seoTitle, description: line.seoDescription, url, siteName: "GetSmoke", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const { lineSlug } = await params;
  const line = getJuiceLine(lineSlug);
  if (!line) notFound();
  const variants = await getVariants(line);
  if (variants.length === 0) notFound();

  const url = `${SITE_URL}/vape-juice/${line.slug}`;
  const image = variants[0]?.image ?? undefined;
  const availability = (s: string) =>
    s === "OUTOFSTOCK" ? "https://schema.org/OutOfStock" : s === "PREORDER" ? "https://schema.org/PreOrder" : "https://schema.org/InStock";
  const anyStock = variants.some((v) => v.stockStatus === "INSTOCK");

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: line.name,
    description: line.seoDescription,
    brand: { "@type": "Brand", name: line.brand },
    image,
    url,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: line.price.toFixed(2),
      highPrice: line.price.toFixed(2),
      offerCount: variants.length,
      availability: anyStock ? "https://schema.org/InStock" : availability(variants[0].stockStatus),
      url,
      seller: { "@type": "Organization", name: "GetSmoke" },
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: line.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Vape Juice", item: `${SITE_URL}/vape-juice` },
      { "@type": "ListItem", position: 3, name: line.name, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <JuiceLinePage line={line} variants={variants} />
    </>
  );
}
