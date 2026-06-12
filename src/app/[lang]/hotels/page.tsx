"use client";

import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Star, MapPin, ArrowRight, WifiHigh, Waves, ForkKnife, FlowerLotus, Car, Barbell, CalendarCheck } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { hotels } from "@/lib/data";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";
import { BookingLink } from "@/components/ui/booking-link";

const amenityIcons: Record<string, React.ReactNode> = {
  "Spa": <FlowerLotus size={16} weight="duotone" />,
  "Spa marin": <FlowerLotus size={16} weight="duotone" />,
  "Spa privatif": <FlowerLotus size={16} weight="duotone" />,
  "Piscine": <Waves size={16} weight="duotone" />,
  "Piscine à débordement": <Waves size={16} weight="duotone" />,
  "Piscine chauffée": <Waves size={16} weight="duotone" />,
  "Restaurant gastronomique": <ForkKnife size={16} weight="duotone" />,
  "Restaurant vue mer": <ForkKnife size={16} weight="duotone" />,
  "Restaurant étoilé": <ForkKnife size={16} weight="duotone" />,
  "Bar lounge": <ForkKnife size={16} weight="duotone" />,
  "Bar à cocktails": <ForkKnife size={16} weight="duotone" />,
  "Centre fitness": <Barbell size={16} weight="duotone" />,
  "Parking": <Car size={16} weight="duotone" />,
  "Plage privée": <Waves size={16} weight="duotone" />,
  "Tennis": <Waves size={16} weight="duotone" />,
  "Conciergerie 24/7": <WifiHigh size={16} weight="duotone" />,
  "Suite présidentielle": <Star size={16} weight="duotone" />,
  "Heliport": <WifiHigh size={16} weight="duotone" />,
};

export default function HotelsPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Collection Mogador · Séjours signature" : locale === "en" ? "Mogador Collection · Signature stays" : "مجموعة موغادور · إقامات مميزة"}
        title={t("hotels.title")}
        subtitle={t("hotels.subtitle")}
        image={customImages['hero-0']}
        ctaLabel={t("common.book_now")}
        bookingParams={{ campaign: "hotels_page", source: "hotels_page_hero" }}
      />

      <section className="py-14 md:py-20">
        <Container>
          <Stagger className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {hotels.map((hotel) => (
              <StaggerItem key={hotel.id}>
                  <div className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
                    <div className="relative h-64 md:h-72 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${hotel.image}')` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_45%,rgba(255,255,255,0.14),transparent_56%)]" />
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-background/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-medium">
                      <Star size={12} weight="fill" className="text-amber-400" />
                      <span>{hotel.rating} {t("hotels.rating")}</span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                      <MapPin size={12} weight="bold" />
                      <span>{hotel.location}</span>
                    </div>
                    <h2 className="text-2xl font-display mb-2">{hotel.name}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {hotel.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {hotel.amenities.slice(0, 4).map((amenity) => (
                        <Badge key={amenity} variant="outline" className="text-xs flex items-center gap-1">
                          {amenityIcons[amenity] || null}
                          {amenity}
                        </Badge>
                      ))}
                      {hotel.amenities.length > 4 && (
                        <Badge variant="default" className="text-xs">
                          +{hotel.amenities.length - 4}
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Link href={`/hotels/${hotel.slug}`}>
                      <Button variant="outline" className="w-full group">
                        {t("hotels.cta_details")}
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                    <BookingLink
                      label={`hotel_card_${hotel.slug}`}
                      params={{ campaign: "hotels_page", hotel: hotel.slug }}
                      className="btn-primary inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs uppercase tracking-[0.12em]"
                    >
                      <CalendarCheck size={16} />
                      {t("common.book_now")}
                    </BookingLink>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
