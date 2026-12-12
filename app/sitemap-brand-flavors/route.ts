import { NextResponse } from "next/server";
import { BRAND_FLAVOR_PAGES, brandFlavorPath } from "@/lib/brand-flavor-pages";

export const revalidate = 3600;

// Sitemap for the "brand + flavor" landing pages (/brands/<brand>/<flavor>)
export async function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = BRAND_FLAVOR_PAGES.map(
    (p) => `
  <url>
    <loc>https://getsmoke.com${brandFlavorPath(p)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  ).join("");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
