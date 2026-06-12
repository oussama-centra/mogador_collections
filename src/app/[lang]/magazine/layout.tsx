import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("magazine", lang);
}

export default function MagazineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
