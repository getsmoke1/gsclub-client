import { Metadata } from "next";
import VapePage from "@/components/vapes/VapePage";
import { noIndex } from "@/lib/noindex";
import { prefetchProducts } from "@/lib/prefetch-products";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { JUICE_LINES, juiceLineForProductName } from "@/lib/juice-lines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: 'https://getsmoke.com/vape-juice' },
  ...noIndex,
  title: "Vape Juice | GetSmoke",
  description: "Shop premium vape juice and e-liquids at GetSmoke. Wide selection of flavors, nicotine strengths, and salt nic options. Fast US shipping, ages 21+.",
};

export default async function VapeJuicePage() {
  const initialProducts = await prefetchProducts("VAPE_JUICE", 24);
  // Product lines (flavor + strength pickers) that currently have live variants
  let lines = [] as typeof JUICE_LINES;
  try {
    const names = await prisma.product.findMany({ where: { isArchived: false, productType: "VAPE_JUICE" }, select: { name: true }, take: 500 });
    lines = JUICE_LINES.filter((l) => names.some((n) => juiceLineForProductName(n.name)?.slug === l.slug));
  } catch {}
  return (
    <>
      <VapePage productType="VAPE_JUICE" initialProducts={initialProducts} heading="Vape Juice" />
      {lines.length > 0 && (
        <nav aria-label="Vape juice lines" className="w-11/12 mx-auto mb-14 font-unbounded">
          <h2 className="font-bold text-xl mb-4">Shop vape juice by line</h2>
          <div className="flex flex-wrap gap-2">
            {lines.map((l) => (
              <Link key={l.slug} href={`/vape-juice/${l.slug}`} className="border-2 border-black rounded-full px-3 py-1.5 text-xs md:text-sm font-bold hover:border-[#fe3500]">
                {l.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
