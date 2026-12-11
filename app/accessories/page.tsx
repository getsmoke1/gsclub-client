import CommingSoon from '@/components/CommingSoon/CommingSoon';
import { getSEOData } from "@/lib/seo";
import { buildSeoMetadata } from "@/lib/canonical";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getSEOData("/accessories");
  // "Coming soon" placeholder - keep it out of the index until the category has products
  return { ...buildSeoMetadata(seoData, "/accessories"), robots: { index: false, follow: true } };
}

const page = () => <CommingSoon />;
export default page;
