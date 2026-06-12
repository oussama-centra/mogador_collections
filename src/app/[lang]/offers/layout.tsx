import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("offers", lang);
}

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
