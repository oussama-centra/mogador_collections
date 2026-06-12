export const siteConfig = {
  name: "Mogador Hotels & Resorts",
  legalName: "STE D'EXPLOITATION DES HOTELS RYAD MOGADOR",
  description:
    "Hôtels et resorts 4 et 5 étoiles au Maroc pour séjours famille, escapades romantiques, affaires, réunions, restauration et bien-être.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.mogadorhotels.com",
  bookingUrl: "https://mogador-aqua-fun.hotelrunner.com/bv3/search",
  hotelBookingUrls: {
    "grand-mogador-aqua-resort": "https://mogador-aqua-fun.hotelrunner.com/bv3/search",
    "grand-mogador-sea-view": "https://grand-mogador-sea-view-spa-1.hotelrunner.com/bv3/search",
    "grand-mogador-menara": "https://grand-mogador-menara.hotelrunner.com/bv3/search",
    "mogador-palace-agdal": "https://grand-mogador-agdal.hotelrunner.com/bv3/search",
    "grand-mogador-agdal": "https://grand-mogador-agdal.hotelrunner.com/bv3/search",
    "mogador-menzah": "https://mogador-menzah.hotelrunner.com/bv3/search",
  },
  reservationsEmail: "reservations@mogador-hotels.com",
  miceEmail: "events@mogador-hotels.com",
  phone: "+212 530 530 530",
  address: "Hassan II street, Marrakech, Morocco",
  social: {
    instagram: "https://www.instagram.com/mogador_hotels/",
    facebook: "https://www.facebook.com/mogadorhr/",
    linkedin: "https://www.linkedin.com/company/mogador-h%C3%B4tels-&-resorts/",
  },
} as const;

export type Locale = "fr" | "en" | "ar";

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
