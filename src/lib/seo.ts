import type { Metadata } from "next";
import { absoluteUrl, siteConfig, type Locale } from "@/lib/site";

type SeoKey = "home" | "destinations" | "hotels" | "experiences" | "offers" | "mice" | "loyalty" | "magazine" | "contact";

const seoCopy: Record<SeoKey, Record<Locale, { title: string; description: string; keywords: string[]; path: string }>> = {
  home: {
    fr: { title: "Mogador Hotels & Resorts | Hôtels 4 et 5 étoiles au Maroc", description: "Réservez en direct votre séjour Mogador à Marrakech, Tanger et Agadir: hôtels premium, spa, restaurants, familles, couples et business.", keywords: ["hôtel Marrakech", "séjour famille Marrakech", "hôtel luxe Maroc", "resort Maroc"], path: "/fr" },
    en: { title: "Mogador Hotels & Resorts | 4 and 5-star hotels in Morocco", description: "Book direct with Mogador Hotels & Resorts in Marrakech, Tangier and Agadir: premium stays, spa, dining, family, romance and business travel.", keywords: ["Morocco luxury hotel", "Marrakech hotel", "Morocco resort", "family stay Marrakech"], path: "/en" },
    ar: { title: "فنادق ومنتجعات موكادور | إقامة فاخرة في المغرب", description: "احجز مباشرة مع موكادور في مراكش وطنجة وأكادير: فنادق راقية، سبا، مطاعم، عائلات، أزواج وأعمال.", keywords: ["فندق مراكش", "منتجع المغرب", "فندق فاخر المغرب"], path: "/ar" },
  },
  destinations: {
    fr: { title: "Destinations Mogador | Marrakech, Tanger et Agadir", description: "Découvrez les destinations Mogador au Maroc et choisissez l'hôtel adapté à votre séjour famille, couple ou business.", keywords: ["hôtel Marrakech", "hôtel Tanger", "resort Maroc"], path: "/fr/destinations" },
    en: { title: "Mogador Destinations | Marrakech, Tangier and Agadir", description: "Explore Mogador destinations in Morocco and choose the right hotel for family, romance or business travel.", keywords: ["Marrakech hotel", "Tangier hotel", "Morocco resort"], path: "/en/destinations" },
    ar: { title: "وجهات موكادور | مراكش وطنجة وأكادير", description: "اكتشف وجهات موكادور في المغرب واختر الفندق المناسب للعائلة أو الرومانسية أو الأعمال.", keywords: ["فندق مراكش", "فندق طنجة", "منتجع المغرب"], path: "/ar/destinations" },
  },
  hotels: {
    fr: { title: "Hôtels Mogador | Chambres, suites, spa et restaurants", description: "Comparez les hôtels Mogador, chambres, suites, restaurants, spa, services et réservez votre séjour en direct.", keywords: ["hôtel luxe Maroc", "hôtel Marrakech", "resort Maroc"], path: "/fr/hotels" },
    en: { title: "Mogador Hotels | Rooms, suites, spa and dining", description: "Compare Mogador hotels, rooms, suites, restaurants, spa and services, then book direct.", keywords: ["Morocco luxury hotel", "Marrakech hotel", "Morocco resort"], path: "/en/hotels" },
    ar: { title: "فنادق موكادور | غرف وأجنحة وسبا ومطاعم", description: "قارن فنادق موكادور والغرف والأجنحة والمطاعم والسبا والخدمات واحجز مباشرة.", keywords: ["فندق فاخر المغرب", "فندق مراكش"], path: "/ar/hotels" },
  },
  experiences: {
    fr: { title: "Expériences Mogador | Bien-être, gastronomie et loisirs", description: "Vivez les expériences Mogador: rituels spa, gastronomie marocaine, loisirs, culture et moments locaux.", keywords: ["spa Marrakech", "gastronomie marocaine", "expériences Maroc"], path: "/fr/experiences" },
    en: { title: "Mogador Experiences | Wellness, dining and leisure", description: "Discover Mogador experiences: spa rituals, Moroccan dining, leisure, culture and local moments.", keywords: ["Morocco spa", "Moroccan dining", "Morocco experiences"], path: "/en/experiences" },
    ar: { title: "تجارب موكادور | العافية والمطاعم والترفيه", description: "اكتشف تجارب موكادور: السبا، المطبخ المغربي، الترفيه، الثقافة واللحظات المحلية.", keywords: ["سبا المغرب", "مطاعم مغربية"], path: "/ar/experiences" },
  },
  offers: {
    fr: { title: "Offres Mogador | Avantages réservation directe", description: "Profitez des offres Mogador, meilleurs tarifs directs, avantages exclusifs et offres limitées.", keywords: ["offre hôtel Marrakech", "réservation directe hôtel", "séjour famille Marrakech"], path: "/fr/offers" },
    en: { title: "Mogador Offers | Direct booking advantages", description: "Enjoy Mogador offers, best direct rates, exclusive benefits and limited hotel deals.", keywords: ["hotel offers Marrakech", "direct hotel booking", "Morocco resort offer"], path: "/en/offers" },
    ar: { title: "عروض موكادور | مزايا الحجز المباشر", description: "استفد من عروض موكادور وأفضل الأسعار المباشرة والمزايا الحصرية والعروض المحدودة.", keywords: ["عروض فنادق المغرب", "حجز مباشر"], path: "/ar/offers" },
  },
  mice: {
    fr: { title: "MICE Mogador | Réunions, séminaires et événements au Maroc", description: "Organisez vos réunions, séminaires, conférences et événements privés avec Mogador: espaces, capacités et devis dédié.", keywords: ["MICE Maroc", "séminaire Marrakech", "salle réunion Marrakech"], path: "/fr/mice" },
    en: { title: "Mogador MICE | Meetings, seminars and events in Morocco", description: "Plan meetings, seminars, conferences and private events with Mogador: venues, capacities and dedicated quote request.", keywords: ["MICE Morocco", "meeting room Marrakech", "corporate events Morocco"], path: "/en/mice" },
    ar: { title: "موكادور للأعمال والفعاليات | اجتماعات ومؤتمرات في المغرب", description: "نظم اجتماعاتك ومؤتمراتك وفعالياتك الخاصة مع موكادور: قاعات، سعات وطلب عرض مخصص.", keywords: ["قاعات اجتماعات المغرب", "فعاليات مراكش"], path: "/ar/mice" },
  },
  loyalty: {
    fr: { title: "Programme Fidélité Mogador Privilege", description: "Rejoignez Mogador Privilege et accédez à des avantages exclusifs, offres prioritaires, surclassements et attentions VIP.", keywords: ["programme fidélité hôtel", "Mogador Privilege"], path: "/fr/loyalty" },
    en: { title: "Mogador Privilege Loyalty Program", description: "Join Mogador Privilege for exclusive benefits, priority offers, upgrades and VIP attentions.", keywords: ["hotel loyalty program", "Mogador Privilege"], path: "/en/loyalty" },
    ar: { title: "برنامج ولاء موكادور بريفيليج", description: "انضم إلى موكادور بريفيليج للحصول على مزايا حصرية وعروض أولوية وترقيات واهتمام VIP.", keywords: ["برنامج ولاء فندقي", "موكادور"], path: "/ar/loyalty" },
  },
  magazine: {
    fr: { title: "Magazine Mogador | Guides destinations et inspirations voyage", description: "Guides de Marrakech, Tanger, expériences marocaines, bien-être, gastronomie et inspirations voyage par Mogador.", keywords: ["guide Marrakech", "blog voyage Maroc", "inspiration voyage Maroc"], path: "/fr/magazine" },
    en: { title: "Mogador Magazine | Destination guides and travel inspiration", description: "Marrakech and Tangier guides, Moroccan experiences, wellness, dining and travel inspiration by Mogador.", keywords: ["Marrakech guide", "Morocco travel blog", "Morocco travel inspiration"], path: "/en/magazine" },
    ar: { title: "مجلة موكادور | أدلة وجهات وإلهام سفر", description: "أدلة مراكش وطنجة وتجارب مغربية وعافية ومطاعم وإلهام سفر من موكادور.", keywords: ["دليل مراكش", "مدونة سفر المغرب"], path: "/ar/magazine" },
  },
  contact: {
    fr: { title: "Contact Mogador | Réservations, conciergerie et demandes privées", description: "Contactez Mogador Hotels & Resorts pour une réservation, une demande privée, un événement ou une assistance conciergerie.", keywords: ["contact hôtel Mogador", "réservation Mogador"], path: "/fr/contact" },
    en: { title: "Contact Mogador | Reservations, concierge and private requests", description: "Contact Mogador Hotels & Resorts for reservations, private requests, events or concierge assistance.", keywords: ["Mogador contact", "Mogador reservations"], path: "/en/contact" },
    ar: { title: "اتصل بموكادور | حجوزات وكونسيرج وطلبات خاصة", description: "تواصل مع فنادق ومنتجعات موكادور للحجوزات والطلبات الخاصة والفعاليات وخدمة الكونسيرج.", keywords: ["اتصال موكادور", "حجز موكادور"], path: "/ar/contact" },
  },
};

export function getSeoMetadata(key: SeoKey, locale: string): Metadata {
  const lang = (locale in seoCopy[key] ? locale : "fr") as Locale;
  const copy = seoCopy[key][lang];
  const url = absoluteUrl(copy.path);

  return {
    title: copy.title,
    description: copy.description,
    keywords: copy.keywords,
    alternates: {
      canonical: url,
      languages: {
        fr: absoluteUrl(seoCopy[key].fr.path),
        en: absoluteUrl(seoCopy[key].en.path),
        ar: absoluteUrl(seoCopy[key].ar.path),
      },
    },
    openGraph: {
      type: "website",
      locale: lang,
      siteName: siteConfig.name,
      title: copy.title,
      description: copy.description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
    },
  };
}

export function organizationJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HotelGroup",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: absoluteUrl(locale === "fr" ? "/fr" : `/${locale}`),
    telephone: siteConfig.phone,
    email: siteConfig.reservationsEmail,
    address: siteConfig.address,
    sameAs: Object.values(siteConfig.social),
  };
}

export function websiteJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl(locale === "fr" ? "/fr" : `/${locale}`),
    inLanguage: locale,
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl(locale === "fr" ? "/fr/hotels" : `/${locale}/hotels`)}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
