import { noIndex } from "@/lib/noindex";
import { Metadata } from "next";
import VapePage from "@/components/vapes/VapePage";
import { prefetchProducts } from "@/lib/prefetch-products";

export const metadata: Metadata = {
  alternates: { canonical: 'https://getsmoke.com/e-hookah' },
  ...noIndex,
  title: "E-Hookah Vapes | GetSmoke",
  description: "Shop E-Hookah disposable devices at GetSmoke. Best selection of electronic hookah pens with authentic flavors. Fast US shipping, competitive prices. Ages 21+.",
};

export const dynamic = "force-dynamic";

export default async function EHookahPage() {
  // Server-render the first products so the page is not empty in the initial HTML
  const initialProducts = await prefetchProducts("HOOKAH", 24);
  return <VapePage productType="HOOKAH" initialProducts={initialProducts} heading="E-Hookah Vapes" />;
}
