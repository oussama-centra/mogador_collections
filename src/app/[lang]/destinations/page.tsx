"use client";

import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { ArrowRight, Buildings, Compass, MapPin, Sparkle, Star } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { hotels } from "@/lib/data";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";

type LocaleKey = "fr" | "en" | "ar";
type DestinationKey = "marrakech" | "tanger" | "agadir";

const destinationLocations: Record<DestinationKey, string> = {
  marrakech: "Marrakech",
  tanger: "Tanger",
  agadir: "Agadir",
};

const destinationProfiles = [
  {
    key: "marrakech",
    number: "01",
    coordinates: "31.6295° N · 7.9811° W",
    image: customImages["hero-0"],
    accentImage: customImages["grand-mogador-menara"],
    tone: "ochre",
    mood: {
      fr: "Ville ocre · jardins · congrès · nuits dorées",
      en: "Ochre city · gardens · congress · golden nights",
      ar: "المدينة الحمراء · حدائق · مؤتمرات · ليال ذهبية",
    },
    story: {
      fr: "Marrakech est pensée comme une scène: arrivée avenue Mohammed VI, parenthèse spa, table marocaine, puis grandes réceptions entre palmiers et architecture monumentale.",
      en: "Marrakech is staged like a scene: arrival on Avenue Mohammed VI, spa rituals, Moroccan dining, then grand receptions between palms and monumental architecture.",
      ar: "مراكش تُعرض كمشهد متكامل: وصول إلى شارع محمد السادس، طقوس سبا، مائدة مغربية، ثم حفلات كبرى بين النخيل والعمارة الفخمة.",
    },
    moments: {
      fr: ["Palais des congrès Agdal", "Spa & hammam", "Avenue Mohammed VI", "Suites et appartements famille"],
      en: ["Agdal congress palace", "Spa & hammam", "Avenue Mohammed VI", "Family suites and apartments"],
      ar: ["قصر مؤتمرات أكدال", "سبا وحمام", "شارع محمد السادس", "أجنحة وشقق للعائلات"],
    },
  },
  {
    key: "tanger",
    number: "02",
    coordinates: "35.7595° N · 5.8340° W",
    image: customImages["hero-1"],
    accentImage: customImages["grand-mogador-sea-view-2"],
    tone: "sea",
    mood: {
      fr: "Baie de Tanger · plage · vues mer · énergie méditerranéenne",
      en: "Tangier bay · beach · sea views · Mediterranean energy",
      ar: "خليج طنجة · شاطئ · إطلالات بحرية · طاقة متوسطية",
    },
    story: {
      fr: "Tanger joue la lumière: plage en accès direct, horizon bleu, salons feutrés et suites ouvertes sur la mer ou la montagne.",
      en: "Tangier plays with light: direct beach access, blue horizon, hushed lounges and suites opening to the sea or mountains.",
      ar: "طنجة تلعب بالضوء: وصول مباشر إلى الشاطئ، أفق أزرق، صالونات هادئة وأجنحة تطل على البحر أو الجبال.",
    },
    moments: {
      fr: ["Accès direct plage", "Vues mer et montagne", "Spa & fitness", "Réunions jusqu'à 120 personnes"],
      en: ["Direct beach access", "Sea and mountain views", "Spa & fitness", "Meetings up to 120 people"],
      ar: ["وصول مباشر للشاطئ", "إطلالات بحرية وجبلية", "سبا ولياقة", "اجتماعات حتى 120 شخصاً"],
    },
  },
  {
    key: "agadir",
    number: "03",
    coordinates: "30.4278° N · 9.5981° W",
    image: customImages["mogador-al-madina"],
    accentImage: customImages["mogador-al-madina-1"],
    tone: "atlantic",
    mood: {
      fr: "Atlantique · plage · golf · douceur balnéaire",
      en: "Atlantic · beach · golf · coastal ease",
      ar: "الأطلسي · شاطئ · غولف · هدوء ساحلي",
    },
    story: {
      fr: "Agadir complète l'imaginaire Mogador avec une respiration atlantique: longues plages, lumière claire, excursions et rythme balnéaire.",
      en: "Agadir completes the Mogador imagination with an Atlantic breath: long beaches, clear light, excursions and a coastal rhythm.",
      ar: "أكادير تكمل عالم موغادور بنَفَس أطلسي: شواطئ طويلة، ضوء صافٍ، رحلات وإيقاع ساحلي.",
    },
    moments: {
      fr: ["Front de mer", "Escapades atlantiques", "Golf & loisirs", "Inspiration voyage Maroc"],
      en: ["Seafront", "Atlantic escapes", "Golf & leisure", "Morocco travel inspiration"],
      ar: ["واجهة بحرية", "رحلات أطلسية", "غولف وترفيه", "إلهام للسفر في المغرب"],
    },
  },
] as const;

const destinations = destinationProfiles.map((destination) => {
  const destinationHotels = hotels.filter((hotel) => hotel.location === destinationLocations[destination.key]);
  return {
    ...destination,
    hotelCount: destinationHotels.length,
    hotels: destinationHotels.map((hotel) => ({
      name: hotel.name,
      slug: hotel.slug,
      rating: hotel.rating,
    })),
  };
});

const pageCopy = {
  fr: {
    eyebrow: "Atlas Mogador",
    title: "Trois atmosphères. Une signature.",
    body: "Explorez chaque destination comme une scène complète: lumière, rythme, hôtels, expériences et raisons de séjourner.",
    universes: "Univers",
    addresses: "Adresses Mogador",
    hotels: "Hôtels associés",
    inspiration: "Destination inspiration",
    exploreHotels: "Explorer les hôtels",
    viewHotel: "Voir l'hôtel",
    constellation: "Constellation hôtelière",
    constellationBody: "Passez de la destination à l'adresse idéale: resort urbain, front de mer, appart-hôtel ou palais des congrès.",
    moments: "Moments signatures",
  },
  en: {
    eyebrow: "Mogador Atlas",
    title: "Three atmospheres. One signature.",
    body: "Explore every destination as a complete scene: light, rhythm, hotels, experiences and reasons to stay.",
    universes: "Universes",
    addresses: "Mogador addresses",
    hotels: "Linked hotels",
    inspiration: "Inspiration destination",
    exploreHotels: "Explore hotels",
    viewHotel: "View hotel",
    constellation: "Hotel constellation",
    constellationBody: "Move from destination to the right address: urban resort, seafront, aparthotel or congress palace.",
    moments: "Signature moments",
  },
  ar: {
    eyebrow: "أطلس موغادور",
    title: "ثلاث أجواء. بصمة واحدة.",
    body: "استكشف كل وجهة كمشهد كامل: الضوء، الإيقاع، الفنادق، التجارب وأسباب الإقامة.",
    universes: "عوالم",
    addresses: "عناوين موغادور",
    hotels: "الفنادق المرتبطة",
    inspiration: "وجهة للإلهام",
    exploreHotels: "استكشف الفنادق",
    viewHotel: "عرض الفندق",
    constellation: "كوكبة الفنادق",
    constellationBody: "انتقل من الوجهة إلى العنوان الأنسب: منتجع حضري، واجهة بحرية، شقق فندقية أو قصر مؤتمرات.",
    moments: "لحظات مميزة",
  },
};

function getLocaleKey(locale: string): LocaleKey {
  return locale === "en" || locale === "ar" ? locale : "fr";
}

export default function DestinationsPage() {
  const t = useTranslations();
  const locale = useLocale();
  const lang = getLocaleKey(locale);
  const copy = pageCopy[lang];
  const hotelDestinations = destinations.filter((destination) => destination.hotelCount > 0).length;

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Marrakech · Tanger · Agadir" : locale === "en" ? "Marrakech · Tangier · Agadir" : "مراكش · طنجة · أكادير"}
        title={t("destinations.title")}
        subtitle={t("destinations.subtitle")}
        image={customImages["hero-0"]}
        ctaLabel={t("common.see_more")}
        ctaHref="/hotels"
      />

      <section className="destination-atlas relative overflow-hidden bg-[#070e1a] py-20 text-white md:py-28">
        <div className="destination-atlas-orb destination-atlas-orb-one" />
        <div className="destination-atlas-orb destination-atlas-orb-two" />
        <Container className="relative z-10">
          <Reveal>
            <div className="destination-atlas-header mx-auto mb-14 max-w-5xl text-center md:mb-20">
              <span className="destination-atlas-eyebrow">
                <Compass size={16} weight="duotone" />
                {copy.eyebrow}
              </span>
              <h2>{copy.title}</h2>
              <p>{copy.body}</p>
            </div>
          </Reveal>

          <div className="destination-atlas-metrics mb-14 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {[
              { value: destinations.length, label: copy.universes },
              { value: hotels.length, label: copy.addresses },
              { value: hotelDestinations, label: copy.hotels },
            ].map((item) => (
              <Reveal key={item.label}>
                <div className="destination-atlas-metric">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="space-y-10 md:space-y-14">
            {destinations.map((dest, index) => (
              <Reveal key={dest.key} direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.08}>
                <article className={`destination-showcase destination-tone-${dest.tone} ${index % 2 === 1 ? "is-reversed" : ""}`}>
                  <div className="destination-image-card">
                    <div className="destination-image-main" style={{ backgroundImage: `url('${dest.image}')` }} />
                    <div className="destination-image-accent" style={{ backgroundImage: `url('${dest.accentImage}')` }} />
                    <div className="destination-image-grade" />
                    <div className="destination-number">{dest.number}</div>
                    <div className="destination-coordinates">
                      <MapPin size={13} weight="fill" />
                      {dest.coordinates}
                    </div>
                  </div>

                  <div className="destination-glass-panel">
                    <span className="destination-mood">
                      <Sparkle size={14} weight="duotone" />
                      {dest.mood[lang]}
                    </span>
                    <h3>{t(`destinations.${dest.key}.title`)}</h3>
                    <p className="destination-description">{t(`destinations.${dest.key}.description`)}</p>
                    <p className="destination-story">{dest.story[lang]}</p>

                    <div className="destination-moments">
                      <span>{copy.moments}</span>
                      <div>
                        {dest.moments[lang].map((moment) => (
                          <em key={moment}>{moment}</em>
                        ))}
                      </div>
                    </div>

                    <div className="destination-hotels-list">
                      <span>{dest.hotelCount > 0 ? copy.hotels : copy.inspiration}</span>
                      <div>
                        {dest.hotels.length > 0 ? (
                          dest.hotels.map((hotel) => (
                            <Link key={hotel.slug} href={`/hotels/${hotel.slug}`} className="destination-hotel-pill">
                              <Star size={12} weight="fill" />
                              {hotel.name}
                            </Link>
                          ))
                        ) : (
                          <Link href="/hotels" className="destination-hotel-pill">
                            <Compass size={12} weight="duotone" />
                            {copy.exploreHotels}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="destination-constellation relative overflow-hidden bg-background py-20 md:py-28">
        <Container>
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.72fr_1fr] lg:items-end">
            <Reveal>
              <div>
                <span className="destination-light-eyebrow">
                  <Buildings size={16} weight="duotone" />
                  {copy.constellation}
                </span>
                <h2 className="mt-5 max-w-2xl font-display text-4xl leading-none tracking-tight text-foreground md:text-6xl">
                  {copy.exploreHotels}
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {copy.constellationBody}
              </p>
            </Reveal>
          </div>

          <div className="destination-hotel-grid">
            {hotels.map((hotel, index) => (
              <Reveal key={hotel.slug} delay={index * 0.04}>
                <Link href={`/hotels/${hotel.slug}`} className="destination-hotel-card group">
                  <div className="destination-hotel-card-image" style={{ backgroundImage: `url('${hotel.image}')` }} />
                  <div className="destination-hotel-card-shade" />
                  <div className="destination-hotel-card-content">
                    <div className="destination-hotel-card-top">
                      <span>
                        <MapPin size={12} weight="fill" />
                        {hotel.location}
                      </span>
                      <span>
                        <Star size={12} weight="fill" />
                        {hotel.rating}
                      </span>
                    </div>
                    <h3>{hotel.name}</h3>
                    <p>{hotel.tagline}</p>
                    <strong>
                      {copy.viewHotel}
                      <ArrowRight size={13} weight="bold" />
                    </strong>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
