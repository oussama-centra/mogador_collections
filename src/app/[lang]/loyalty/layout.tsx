import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("loyalty", lang);
}

export default function LoyaltyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
