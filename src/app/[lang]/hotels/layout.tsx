import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("hotels", lang);
}

export default function HotelsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
