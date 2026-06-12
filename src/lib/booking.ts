import { siteConfig, type Locale } from "@/lib/site";

export type BookingParams = {
  locale?: string;
  destination?: string;
  hotel?: string;
  offer?: string;
  checkin?: Date | string | null;
  checkout?: Date | string | null;
  guests?: string | number | null;
  campaign?: string;
  source?: string;
};

function getBookingBaseUrl(hotel?: string) {
  if (!hotel) return siteConfig.bookingUrl;

  return siteConfig.hotelBookingUrls[hotel as keyof typeof siteConfig.hotelBookingUrls] || siteConfig.bookingUrl;
}

function formatBookingDate(value?: Date | string | null) {
  if (!value) return null;
  if (typeof value === "string") return value;
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function buildBookingUrl(params: BookingParams = {}) {
  const url = new URL(getBookingBaseUrl(params.hotel));
  const locale = (params.locale || "fr") as Locale;
  const checkin = formatBookingDate(params.checkin);
  const checkout = formatBookingDate(params.checkout);
  const guests = params.guests ? String(params.guests) : null;

  url.searchParams.set("language", locale);
  url.searchParams.set("locale", locale);
  url.searchParams.set("utm_source", "mogador-website");
  url.searchParams.set("utm_medium", "direct-booking");
  url.searchParams.set("utm_campaign", params.campaign || "direct_reservation");

  if (params.source) url.searchParams.set("utm_content", params.source);
  if (params.destination) url.searchParams.set("destination", params.destination);
  if (params.hotel) url.searchParams.set("hotel", params.hotel);
  if (params.offer) url.searchParams.set("offer", params.offer);
  if (checkin) url.searchParams.set("checkin", checkin);
  if (checkout) url.searchParams.set("checkout", checkout);
  if (guests) url.searchParams.set("adults", guests);
  if (guests) url.searchParams.set("guests", guests);
  url.searchParams.set("rooms", "1");
  url.searchParams.set("children", "0");

  return url.toString();
}
