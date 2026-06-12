import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("mice", lang);
}

export default function MiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
