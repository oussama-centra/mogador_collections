"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { hotels } from "@/lib/data";
import {
  ArrowRight,
  WifiHigh,
  ForkKnife,
  CalendarCheck,
  Phone,
  FlowerLotus,
  PersonSimpleSwim,
  Presentation,
} from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import FlipGallery from "@/components/ui/flip-gallery";
import RoomScroller from "@/components/ui/room-scroller";
import { PageHero } from "@/components/sections/page-hero";
import { BookingLink } from "@/components/ui/booking-link";
import { absoluteUrl, siteConfig } from "@/lib/site";

export default function HotelDetailPage() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const slug = params.slug as string;

  const hotel = hotels.find((h) => h.slug === slug);

  if (!hotel) {
    return (
      <Container className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-display mb-4">{t("common.error")}</h1>
        <p className="text-muted-foreground mb-8">
          {locale === "fr"
            ? "Hôtel non trouvé"
            : locale === "en"
            ? "Hotel not found"
            : "الفندق غير موجود"}
        </p>
        <Link href="/hotels">
          <Button variant="outline">
            <ArrowRight size={16} className="mr-2" />
            {t("common.back")}
          </Button>
        </Link>
      </Container>
    );
  }

  const hotelJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    description: hotel.description,
    image: hotel.images,
    starRating: { "@type": "Rating", ratingValue: hotel.rating },
    address: {
      "@type": "PostalAddress",
      addressLocality: hotel.location,
      addressCountry: "MA",
    },
    telephone: siteConfig.phone,
    email: siteConfig.reservationsEmail,
    url: absoluteUrl(`/${locale}/hotels/${hotel.slug}`),
    amenityFeature: hotel.amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity,
      value: true,
    })),
    makesOffer: hotel.rooms.map((room) => ({
      "@type": "Offer",
      name: room.title,
      description: room.description,
      availability: "https://schema.org/InStock",
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }} />
      <PageHero
        eyebrow={`${hotel.location} · ${hotel.rating} ${locale === "fr" ? "étoiles" : locale === "en" ? "stars" : "نجوم"} · ${locale === "ar" ? "مجموعة موغادور" : "Mogador Collection"}`}
        title={hotel.name}
        subtitle={hotel.tagline}
        image={hotel.image}
        ctaLabel={t("hotels.cta")}
        bookingParams={{ campaign: "hotel_detail", source: `hotel_${hotel.slug}_hero`, hotel: hotel.slug }}
      />

      <Section title={hotel.name} subtitle={hotel.description}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hotel.amenities.map((amenity, i) => (
            <Reveal key={amenity} delay={i * 0.05}>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                  <WifiHigh size={20} weight="duotone" />
                </div>
                <span className="font-medium">{amenity}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>


      {hotel.rooms.length > 0 && (
        <section className="relative bg-background overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight mb-2">
              {t("hotels.rooms")}
            </h2>
          </div>
          <div className="w-full">
            <RoomScroller rooms={hotel.rooms} images={hotel.images} hotelSlug={hotel.slug} />
          </div>
        </section>
      )}


      {hotel.restaurants.length > 0 && (
      <Section title={t("hotels.dining")}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <Reveal>
              <div className="mb-6">
                <Badge variant="outline" className="mb-4 w-fit">
                  <ForkKnife size={12} className="mr-1" />
                  {t("hotels.dining")}
                </Badge>
                <h3 className="text-2xl md:text-3xl font-display text-foreground mb-2">
                  {locale === "fr" ? "Une cuisine d'exception" : locale === "en" ? "Exceptional cuisine" : "مطبخ استثنائي"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-2xl">
                  {locale === "fr"
                    ? "Des saveurs qui racontent une histoire, entre tradition marocaine et influences internationales."
                    : locale === "en"
                    ? "Flavors that tell a story, between Moroccan tradition and international influences."
                    : "نكهات تحكي قصة، بين التقاليد المغربية والتأثيرات العالمية."}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hotel.restaurants.map((r, idx) => (
                <Reveal key={r.id} delay={idx * 0.06}>
                  <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:shadow-2xl transition-transform transform hover:-translate-y-1">
                    <div className="relative h-44 md:h-56 bg-center bg-cover" style={{ backgroundImage: `url('${r.image}')` }} />
                    <div className="p-6">
                      <h4 className="text-xl font-display mb-1">{r.name}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{r.description}</p>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm text-primary font-semibold">{r.signature}</span>
                        <Button variant="outline" size="sm">{locale === 'fr' ? 'Voir le menu' : locale === 'en' ? 'View menu' : 'عرض القائمة'}</Button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <div className="rounded-3xl overflow-hidden">
                <FlipGallery images={[...hotel.restaurants.map(r => r.image), ...hotel.images]} />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
      )}

      <Section title={locale === "fr" ? "Spa, loisirs & événements" : locale === "en" ? "Spa, leisure & events" : "السبا والترفيه والفعاليات"}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: FlowerLotus,
              title: locale === "fr" ? "Spa & bien-être" : locale === "en" ? "Spa & wellness" : "السبا والعافية",
              body: locale === "fr" ? "Hammam, massages et rituels inspirés du Maroc pour transformer le séjour en parenthèse sensorielle." : locale === "en" ? "Hammam, massages and Moroccan-inspired rituals turn every stay into a sensory retreat." : "حمام وتدليك وطقوس مغربية لتحويل الإقامة إلى تجربة حسية.",
              href: "/experiences",
            },
            {
              icon: PersonSimpleSwim,
              title: locale === "fr" ? "Loisirs & famille" : locale === "en" ? "Leisure & family" : "الترفيه والعائلة",
              body: locale === "fr" ? "Piscines, espaces détente et services pensés pour les familles, les couples et les voyageurs internationaux." : locale === "en" ? "Pools, leisure spaces and services designed for families, couples and international guests." : "مسابح ومساحات استرخاء وخدمات للعائلات والأزواج والمسافرين الدوليين.",
              href: "/experiences",
            },
            {
              icon: Presentation,
              title: "MICE",
              body: locale === "fr" ? "Salles, pauses, hébergement et coordination pour séminaires, réunions et événements corporate." : locale === "en" ? "Venues, breaks, accommodation and coordination for seminars, meetings and corporate events." : "قاعات واستراحات وإقامة وتنسيق للندوات والاجتماعات وفعاليات الشركات.",
              href: "/mice",
            },
          ].map((item) => (
            <Reveal key={item.title}>
              <Link href={item.href} className="group block h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-white">
                  <item.icon size={28} weight="duotone" />
                </div>
                <h3 className="mb-3 text-2xl font-display">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title={t("hotels.gallery")} variant="muted">
        <div className="max-w-6xl mx-auto mb-12 text-center">
          <span className="inline-block text-[0.58rem] uppercase tracking-[0.36em] text-primary mb-4">
            {locale === "fr" ? "Carnet visuel" : locale === "en" ? "Visual diary" : "دفتر بصري"}
          </span>
          <p className="text-muted-foreground max-w-2xl mx-auto font-serif leading-relaxed">
            {locale === "fr"
              ? "Une galerie pensée comme une séquence de film: lumière, matières, chambres et instants de table se révèlent scène après scène."
              : locale === "en"
              ? "A gallery staged like a film sequence: light, textures, rooms and dining moments unfold scene by scene."
              : "معرض مصمم كلقطة سينمائية: الضوء والخامات والغرف ولحظات المائدة تظهر مشهداً بعد مشهد."}
          </p>
        </div>
        <div className="max-w-7xl mx-auto mb-6">
          <FlipGallery images={hotel.images} />
        </div>
      </Section>

      <Section title={t("hotels.services")} variant="muted">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {hotel.services.map((s, i) => (
            <Reveal key={s} delay={i * 0.06}>
              <div className="group rounded-xl p-6 bg-card border border-border hover:shadow-xl transition-all transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Phone size={18} />
                </div>
                <h4 className="font-display mb-2">{s}</h4>
                <p className="text-sm text-muted-foreground">{t("hotels.services_desc")}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="relative py-16 md:py-22 overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/50 rounded-full blur-[120px]" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl lg:text-6xl font-display tracking-tight mb-6"
          >
            {locale === "fr"
              ? "Prêt à vivre l'expérience ?"
              : locale === "en"
              ? "Ready to experience it?"
              : "هل أنت مستعد لتجربة ذلك؟"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-white/60 max-w-xl mx-auto mb-10"
          >
            {locale === "fr"
              ? `Réservez votre séjour au ${hotel.name} et laissez-vous séduire par le luxe discret de l'hospitalité marocaine.`
              : locale === "en"
              ? `Book your stay at ${hotel.name} and let yourself be seduced by the discreet luxury of Moroccan hospitality.`
              : `احجز إقامتك في ${hotel.name} ودع نفسك تنجذب إلى الفخامة الراقية للضيافة المغربية.`}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <BookingLink
              label={`hotel_${hotel.slug}_final_cta`}
              params={{ campaign: "hotel_detail", hotel: hotel.slug }}
              className="btn-primary hero-cta text-base px-10 h-14"
            >
              <CalendarCheck size={18} className="mr-2" />
              {t("hotels.cta")}
            </BookingLink>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
