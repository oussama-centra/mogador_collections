import { NextResponse } from "next/server";
import { buildBookingUrl } from "@/lib/booking";

export function GET(request: Request) {
  const url = new URL(request.url);
  const bookingUrl = buildBookingUrl({
    locale: url.searchParams.get("locale") || "fr",
    destination: url.searchParams.get("destination") || undefined,
    hotel: url.searchParams.get("hotel") || undefined,
    offer: url.searchParams.get("offer") || undefined,
    checkin: url.searchParams.get("checkin") || undefined,
    checkout: url.searchParams.get("checkout") || undefined,
    guests: url.searchParams.get("guests") || undefined,
    source: url.searchParams.get("source") || "server_redirect",
    campaign: url.searchParams.get("campaign") || "direct_reservation",
  });

  return NextResponse.redirect(bookingUrl, 302);
}
