"use client";

import { useTranslations, useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Clock, Lightning, CalendarCheck, ArrowRight } from "@phosphor-icons/react";
import { offers } from "@/lib/data";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";
import { BookingLink } from "@/components/ui/booking-link";

export default function OffersPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Réservation directe · Privilèges · Offres limitées" : locale === "en" ? "Direct booking · Privileges · Limited offers" : "حجز مباشر · امتيازات · عروض محدودة"}
        title={t("offers.title")}
        subtitle={t("offers.subtitle")}
        image={customImages['mogador-marrakech-5']}
        ctaLabel={t("offers.cta")}
        bookingParams={{ campaign: "offers", source: "offers_page_hero" }}
        compactTitle
      />

      <Section>
        <div className="mx-auto max-w-7xl">
        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {offers.map((offer, i) => {
            return (
              <StaggerItem key={offer.id}>
                <div
                  className={`group relative flex h-full min-h-[430px] overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                    i === 0
                      ? "border-primary/30 bg-card shadow-xl shadow-primary/10"
                      : "border-border bg-card"
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {i === 0 && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100%]" />
                  )}
                  <div className="flex h-full w-full flex-col p-7 md:p-8">
                    <h2 className="mb-3 text-[1.45rem] font-display leading-tight tracking-tight md:text-[1.65rem]" style={{ transform: 'translateZ(22px)' }}>{offer.title}</h2>
                    <p className="mb-6 text-sm leading-7 text-muted-foreground" style={{ transform: 'translateZ(14px)' }}>
                      {offer.description}
                    </p>
                    <div className="mb-6 flex items-start justify-between gap-3">
                      <Badge variant="primary" className="px-3.5 py-1.5 text-sm">
                        {offer.discount}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1.5 text-[0.68rem]"
                      >
                        <Lightning size={12} weight="fill" className="text-amber-500" />
                        {t("offers.limited")}
                      </Badge>
                    </div>

                    {offer.benefits && (
                      <ul className="mb-6 space-y-2.5">
                        {offer.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto mb-6 flex items-center gap-1.5 border-b border-border/50 pb-6 text-xs leading-5 text-muted-foreground">
                      <Clock size={14} />
                      <span>
                        {t("offers.valid_until")} {offer.validUntil}
                      </span>
                    </div>

                    <BookingLink
                      label={`offer_${offer.id}`}
                      params={{ campaign: "offers", offer: offer.id, hotel: offer.hotel || undefined }}
                      className={`relative inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-500 group ${
                        i === 0
                          ? "btn-primary magnetic"
                          : "border border-foreground text-foreground hover:bg-foreground hover:text-background"
                      }`}
                    >
                      <CalendarCheck size={16} className="mr-2" />
                      {t("offers.cta")}
                      <ArrowRight
                        size={16}
                        className="ml-auto group-hover:translate-x-1 transition-transform"
                      />
                    </BookingLink>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
        </div>
      </Section>

      <Section variant="muted">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-display tracking-tight mb-4">
              {locale === "fr"
                ? "Pourquoi réserver directement ?"
                : locale === "en"
                ? "Why book directly?"
                : "لماذا الحجز مباشرة؟"}
            </h2>
            <p className="text-muted-foreground mb-8">
              {locale === "fr"
                ? "En réservant directement sur notre site, vous accédez au moteur officiel HotelRunner, aux meilleurs tarifs disponibles et à une réservation sécurisée."
                : locale === "en"
                ? "By booking directly on our site, you access the official HotelRunner engine, the best available rates and secure online booking."
                : "بالحجز مباشرة على موقعنا، تستفيد من أفضل سعر مضمون ومزايا حصرية ومرونة كاملة."}
            </p>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Lightning, label: locale === "fr" ? "Meilleurs tarifs" : locale === "en" ? "Best rates" : "أفضل الأسعار" },
              { icon: CalendarCheck, label: locale === "fr" ? "Réservation sécurisée" : locale === "en" ? "Secure booking" : "حجز آمن" },
              { icon: ArrowRight, label: locale === "fr" ? "Gestion en ligne" : locale === "en" ? "Online management" : "إدارة عبر الإنترنت" },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary">
                    <item.icon size={24} weight="duotone" />
                  </div>
                  <span className="text-sm font-medium text-center">{item.label}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>
    </>
  );
}
