import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("destinations", lang);
}

export default function DestinationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
