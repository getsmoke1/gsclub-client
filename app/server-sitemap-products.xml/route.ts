import { prisma } from "@/lib/prisma";
import { JUICE_LINES, juiceLineForProductName } from "@/lib/juice-lines";
import { NextResponse } from "next/server";

// Helper function to escape XML special characters
function escapeXml(unsafe: string) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        isArchived: false,
      },
      select: {
        id: true,
        slug: true,
        name: true,
        updatedAt: true,
        images: {
          select: {
            url: true,
          },
          take: 1,
        },
      },
    });

    const visible = products.filter((p) => !juiceLineForProductName(p.name));
    const liveLines = JUICE_LINES.filter((l) => products.some((p) => juiceLineForProductName(p.name)?.slug === l.slug));
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${visible
  .map(
    (product) => `
  <url>
    <loc>https://getsmoke.com/product/${product.slug}</loc>
    <lastmod>${product.updatedAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    ${
      product.images.length > 0
        ? `<image:image>
      <image:loc>${escapeXml(product.images[0].url)}</image:loc>
      <image:title>${escapeXml(product.name)}</image:title>
    </image:image>`
        : ""
    }
  </url>`
  )
  .join("")}${liveLines
  .map(
    (l) => `
  <url>
    <loc>https://getsmoke.com/vape-juice/${l.slug}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join("")}
</urlset>`;

    return new NextResponse(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Error generating products sitemap:", error);
    return new NextResponse("Error generating sitemap", { status: 500 });
  }
}
