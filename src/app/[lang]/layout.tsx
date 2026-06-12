import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Navigation } from "@/components/sections/navigation";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SiteCinematics } from "@/components/motion/site-cinematics";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(routing.locales, lang)) notFound();

  const messages = await getMessages();
  const jsonLd = [organizationJsonLd(lang), websiteJsonLd(lang)];

  return (
    <NextIntlClientProvider locale={lang} messages={messages}>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <SiteCinematics />
      <div
        className="flex min-h-dvh flex-col"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
