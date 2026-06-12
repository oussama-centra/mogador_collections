import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("contact", lang);
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
