import type { Metadata } from "next";
import { hotels } from "@/lib/data";
import { absoluteUrl, siteConfig } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const hotel = hotels.find((item) => item.slug === slug);

  if (!hotel) {
    return {
      title: "Hôtel Mogador",
      description: siteConfig.description,
    };
  }

  const path = `/${lang}/hotels/${hotel.slug}`;
  const title = `${hotel.name} | Hôtel ${hotel.rating} étoiles à ${hotel.location}`;
  const description = `${hotel.tagline}. ${hotel.description}`;

  return {
    title,
    description,
    keywords: [hotel.name, `hôtel ${hotel.location}`, "hôtel luxe Maroc", "Mogador Hotels"],
    alternates: {
      canonical: absoluteUrl(path),
      languages: {
        fr: absoluteUrl(`/fr/hotels/${hotel.slug}`),
        en: absoluteUrl(`/en/hotels/${hotel.slug}`),
        ar: absoluteUrl(`/ar/hotels/${hotel.slug}`),
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: absoluteUrl(path),
      images: [{ url: hotel.image, alt: hotel.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [hotel.image],
    },
  };
}

export default function HotelSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
