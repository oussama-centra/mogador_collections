import type { MetadataRoute } from "next";
import { hotels } from "@/lib/data";
import { magazineArticles } from "@/lib/magazine";
import { siteConfig } from "@/lib/site";

const locales = ["fr", "en", "ar"];
const staticRoutes = ["", "destinations", "hotels", "experiences", "offers", "mice", "loyalty", "magazine", "contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticEntries = locales.flatMap((locale) =>
    staticRoutes.map((route) => ({
      url: `${base}/${locale}${route ? `/${route}` : ""}`,
      lastModified: now,
      changeFrequency: route === "magazine" || route === "offers" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : route === "hotels" || route === "offers" ? 0.9 : 0.75,
    }))
  );

  const hotelEntries = locales.flatMap((locale) =>
    hotels.map((hotel) => ({
      url: `${base}/${locale}/hotels/${hotel.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }))
  );

  const articleEntries = locales.flatMap((locale) =>
    magazineArticles.map((article) => ({
      url: `${base}/${locale}/magazine/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }))
  );

  return [...staticEntries, ...hotelEntries, ...articleEntries];
}
