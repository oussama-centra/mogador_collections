import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("experiences", lang);
}

export default function ExperiencesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
