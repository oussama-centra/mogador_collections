import type { Metadata, Viewport } from "next";
import { Didact_Gothic } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { siteConfig } from "@/lib/site";

const didact = Didact_Gothic({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mogador Hotels & Resorts | L'Art de l'Hospitalité Marocaine",
    template: "%s | Mogador Hotels & Resorts",
  },
  description:
    "Découvrez nos hôtels et resorts 5 étoiles à Marrakech et Tanger. Une expérience unique d'hospitalité marocaine, entre luxe, authenticité et raffinement.",
  keywords: [
    "hôtel Marrakech",
    "séjour famille Marrakech",
    "hôtel luxe Maroc",
    "resort Maroc",
    "Mogador",
    "hôtel Tanger",
  ],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Mogador Hotels & Resorts | L'Art de l'Hospitalité Marocaine",
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mogador Hotels & Resorts",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      className={`${didact.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://u.profitroom.pl" />
        <link rel="dns-prefetch" href="https://u.profitroom.pl" />
      </head>
      <body className="relative min-h-dvh flex flex-col overflow-x-clip bg-background text-foreground font-sans">
        <GoogleAnalytics />
        <div className="divine-ambient-bg" aria-hidden />
        {children}
      </body>
    </html>
  );
}
