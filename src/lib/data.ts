import { customImages } from "./custom-images";

const breakfastIncluded = "Petit-déjeuner inclus";
const roomOnly = "Hébergement seul";

function roomMeta(guests: number, adults: number, mealPlan: string, area?: number) {
  return [
    ...(area ? [`${area} m²`] : []),
    `Jusqu'à ${guests} voyageurs`,
    `${adults} adulte${adults > 1 ? "s" : ""} max`,
    mealPlan,
  ];
}

type RoomData = {
  key: string;
  title: string;
  description: string;
  image: string;
  meta?: string[];
  amenities?: string[];
};

type RestaurantData = {
  id: string;
  name: string;
  image: string;
  description: string;
  signature: string;
};

type HotelRunnerData = {
  image?: string;
  images?: string[];
  tagline?: string;
  description?: string;
  amenities?: string[];
  services?: string[];
  restaurants?: RestaurantData[];
  rooms: RoomData[];
};

// Sourced from Mogador HotelRunner bv3 store and availability responses.
const hotelRunnerData: Record<string, HotelRunnerData> = {
  "grand-mogador-aqua-resort": {
    image: "https://cdn-cms6.hotelrunner.com/assets/photos/product/72cdd53c-1a19-4213-a755-4bbcb47c72b2.jpg",
    images: [
      "https://cdn-cms6.hotelrunner.com/assets/photos/product/72cdd53c-1a19-4213-a755-4bbcb47c72b2.jpg",
      "https://cdn-cms2.hotelrunner.com/assets/photos/product/22ced58c-b035-4486-a37e-edf72502da5d.jpg",
      "https://cdn-cms0.hotelrunner.com/assets/photos/product/c1d0332d-f74f-4a8e-af36-ef554f5422e6.jpg",
      "https://cdn-cms2.hotelrunner.com/assets/photos/product/44c5e6c3-9863-4b5a-8fe0-1842690cf5d3.jpg",
      "https://cdn-cms5.hotelrunner.com/assets/photos/product/a685a865-f3d4-4512-9e9a-18fb152cd803.jpg",
      "https://cdn-cms5.hotelrunner.com/assets/photos/product/75f7d691-32c5-4b43-9dcc-7564afb82fed.jpg",
      customImages["grand-mogador-aqua-resort-1"],
      customImages["grand-mogador-aqua-resort-2"],
    ],
    tagline: "Resort 5 étoiles face aux remparts du palais royal à Marrakech",
    description:
      "Face aux anciens remparts du palais royal, à 10 minutes de la place Jemaa el-Fna et de l'aéroport de Marrakech, le Grand Mogador Aqua Resort propose des chambres élégantes avec balcon privé donnant sur la piscine, les jardins de l'Agdal ou les montagnes de l'Atlas. HotelRunner indique trois restaurants de spécialités marocaines et internationales, un snack au bord de la piscine, un salon de thé à la menthe et un centre bien-être avec sauna, hammam, jacuzzi et piscine intérieure en supplément.",
    amenities: [
      "Balcons privés",
      "Vues piscine, jardins Agdal ou Atlas",
      "3 restaurants",
      "Snack au bord de la piscine",
      "Salon de thé à la menthe",
      "Piscine",
      "Piscine chauffée",
      "Centre fitness",
      "Centre bien-être",
      "Sauna",
      "Hammam",
      "Jacuzzi",
      "Business center",
      "Salles de conférence",
      "Parking public",
    ],
    services: [
      "Check-in après 15:00",
      "Check-out à 12:00",
      "Service en chambre",
      "Service en chambre 24h/24",
      "Bagagerie",
      "Manutention des bagages",
      "Aires de jeux enfants",
      "Banquets et réunions",
      "Terrasse et solarium",
      "Animaux non admis",
    ],
    restaurants: [
      {
        id: "aqua-restaurants",
        name: "3 restaurants",
        image: customImages["grand-mogador-aqua-resort-2"],
        description:
          "HotelRunner indique trois restaurants servant des spécialités marocaines et internationales, avec petit-déjeuner buffet chaque matin.",
        signature: "Cuisine marocaine & internationale",
      },
      {
        id: "aqua-pool-snack",
        name: "Snack piscine & salon",
        image: customImages["grand-mogador-aqua-resort-1"],
        description:
          "Pause légère au bord de la piscine ou thé à la menthe dans le lounge selon les informations HotelRunner.",
        signature: "Snack & thé à la menthe",
      },
    ],
    rooms: [
      {
        key: "double-room",
        title: "Chambre Double",
        description:
          "Chambre double avec balcon, climatisation et minibar, donnant sur le jardin selon la configuration HotelRunner.",
        image: "https://cdn-cms3.hotelrunner.com/assets/photos/product/7f5fcf41-62bb-4271-89e9-019dd7c9d013.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 42),
        amenities: ["Lit king", "Vue jardin", "Balcon", "Baignoire et douche", "Wi-Fi", "Minibar", "Coffre-fort", "Non-fumeur"],
      },
      {
        key: "double-room-pool-view",
        title: "Chambre Double vue piscine",
        description:
          "Chambre double avec balcon donnant sur la piscine, coin salon et minibar.",
        image: "https://cdn-cms5.hotelrunner.com/assets/photos/product/1911c6e2-5b37-43b7-be2d-de53a8d0a6c2.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 42),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Coin salon", "Wi-Fi", "Minibar", "Climatisation", "Coffre-fort"],
      },
      {
        key: "family-room",
        title: "Chambre Familiale",
        description:
          "Chambre familiale avec lits twin extra longs, balcon, vues jardin ou ville, salle de bain avec baignoire et douche, Wi-Fi, minibar et climatisation individuelle.",
        image: "https://cdn-cms5.hotelrunner.com/assets/photos/product/ce7e46d6-a373-4a3a-bf0f-ac86cdc117dc.jpg",
        meta: roomMeta(4, 2, breakfastIncluded),
        amenities: ["Lits twin extra longs", "Vue jardin", "Vue ville", "Balcon", "Wi-Fi", "Minibar", "Climatisation", "Coffre-fort"],
      },
      {
        key: "junior-suite",
        title: "Suite Junior",
        description:
          "Suite Junior avec lit king, balcon, vue jardin, coin salon, salle de bain avec baignoire et douche, peignoirs, Wi-Fi, minibar et coffre-fort.",
        image: "https://cdn-cms5.hotelrunner.com/assets/photos/product/418a997c-59c4-491d-b981-e674f78a9999.jpg",
        meta: roomMeta(2, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue jardin", "Balcon", "Coin salon", "Peignoirs", "Wi-Fi", "Minibar", "Coffre-fort"],
      },
      {
        key: "junior-suite-pool-view",
        title: "Suite Junior vue piscine",
        description:
          "Suite Junior avec lit king, balcon donnant sur la piscine, coin salon, salle de bain avec baignoire et douche, peignoirs, Wi-Fi et minibar.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/088c10e4-0fe7-44d4-8e48-bf079480661b.jpg",
        meta: roomMeta(2, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Coin salon", "Peignoirs", "Wi-Fi", "Minibar", "Coffre-fort"],
      },
      {
        key: "twin-room",
        title: "Chambre Twin",
        description:
          "Chambre twin avec balcon, climatisation et minibar, équipée d'une salle de bain avec baignoire et douche.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/61b943d9-f203-4117-8257-f4dfe54f7ff8.jpg",
        meta: roomMeta(2, 2, breakfastIncluded, 42),
        amenities: ["Lits twin", "Vue jardin", "Balcon", "Baignoire et douche", "Wi-Fi", "Minibar", "Climatisation", "Coffre-fort"],
      },
      {
        key: "twin-room-pool-view",
        title: "Chambre Twin vue piscine",
        description:
          "Chambre twin avec balcon donnant sur la piscine, coin salon, climatisation et minibar.",
        image: "https://cdn-cms3.hotelrunner.com/assets/photos/product/93a8dee1-f5c0-40f5-b067-baa5d6384fe1.jpg",
        meta: roomMeta(2, 2, breakfastIncluded, 42),
        amenities: ["Lits twin", "Vue piscine", "Balcon", "Coin salon", "Wi-Fi", "Minibar", "Climatisation", "Coffre-fort"],
      },
    ],
  },
  "grand-mogador-sea-view": {
    rooms: [
      {
        key: "deluxe-room-sea-view",
        title: "Chambre Deluxe vue mer",
        description:
          "Chambre Deluxe vue mer avec lit king, balcon, salle de douche, téléphone, TV câble et satellite, Wi-Fi, climatisation individuelle, sèche-cheveux, coffre-fort et bidet.",
        image: "https://cdn-cms3.hotelrunner.com/assets/photos/product/761f86fa-dddf-4565-9578-ea1e7a1a036d.jpeg",
        meta: roomMeta(4, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue mer", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Climatisation", "Coffre-fort"],
      },
      {
        key: "junior-suite-mountain-view",
        title: "Suite Junior vue montagne",
        description:
          "Suite climatisée avec vue mer ou montagne, TV, téléphone et minibar; HotelRunner mentionne pâtisseries marocaines et thé à l'arrivée, avec surclassement sous réserve de disponibilité.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/f3aa2881-92ca-43e1-9168-1343852a7fa3.jpg",
        meta: roomMeta(4, 3, breakfastIncluded, 75),
        amenities: ["Lit king", "Vue montagne", "Balcon", "Wi-Fi", "TV satellite", "Minibar", "Climatisation", "Coffre-fort"],
      },
      {
        key: "junior-suite-sea-view",
        title: "Suite Junior vue mer",
        description:
          "Suite Junior climatisée avec TV, téléphone, minibar, balcon et vues mer ou piscine selon configuration HotelRunner.",
        image: "https://cdn-cms6.hotelrunner.com/assets/photos/product/362b4880-a880-45bd-8cb5-237399eeae68.jpg",
        meta: roomMeta(4, 3, breakfastIncluded, 75),
        amenities: ["Lit king", "Vue mer", "Vue piscine", "Balcon", "Wi-Fi", "TV satellite", "Minibar", "Climatisation"],
      },
      {
        key: "senior-suite",
        title: "Suite Senior",
        description:
          "Grande suite climatisée avec vues mer ou montagne, TV, téléphone et minibar; pâtisseries marocaines et thé à l'arrivée selon HotelRunner.",
        image: "https://cdn-cms3.hotelrunner.com/assets/photos/product/47588a72-c90d-4467-bf62-348bca7afb88.jpg",
        meta: roomMeta(5, 4, breakfastIncluded, 85),
        amenities: ["Lit king", "Vue mer", "Vue ville", "Balcon", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
      {
        key: "superior-room-mountain-view",
        title: "Chambre Supérieure vue montagne",
        description:
          "Chambre Supérieure avec vue montagne, minibar et climatisation; HotelRunner mentionne pâtisseries marocaines et thé à l'arrivée, avec surclassement selon disponibilité.",
        image: "https://cdn-cms4.hotelrunner.com/assets/photos/product/067e016a-fc63-4aea-89ce-56b157913e55.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 41),
        amenities: ["Lit king", "Vue montagne", "Balcon", "Douche", "Wi-Fi", "Minibar", "Climatisation", "Sèche-cheveux"],
      },
      {
        key: "superior-room-sea-view",
        title: "Chambre Supérieure vue mer",
        description:
          "Chambre Supérieure vue mer avec balcon, climatisation, minibar, Wi-Fi, peignoirs, sèche-cheveux et espace non-fumeur.",
        image: "https://cdn-cms5.hotelrunner.com/assets/photos/product/554c5670-3101-4f2b-8de8-e0c07666d3ba.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 41),
        amenities: ["Vue mer", "Balcon", "Douche", "Wi-Fi", "Minibar", "Peignoirs", "Sèche-cheveux", "Non-fumeur"],
      },
    ],
  },
  "grand-mogador-menara": {
    rooms: [
      {
        key: "chambre-standard",
        title: "Chambre Standard",
        description:
          "Offrant une vue sur la ville, cette chambre double spacieuse dispose d'un coin salon et d'une armoire.",
        image: "https://cdn-cms1.hotelrunner.com/assets/photos/product/22856aba-00bf-4567-9299-781f2ddcca60.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 38),
        amenities: ["Lit king", "Vue ville", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Coin salon"],
      },
      {
        key: "chambre-standard-vue-piscine",
        title: "Chambre Standard vue piscine",
        description:
          "Chambre double spacieuse avec coin salon, armoire, carrelage et vue sur la piscine.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/c71e5f4c-8773-47b7-9bf7-2b7ca5068788.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 38),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Coin salon"],
      },
      {
        key: "chambre-deluxe",
        title: "Chambre Deluxe",
        description:
          "Chambre double spacieuse avec climatisation, minibar, terrasse avec vue sur le jardin et salle de bains privative avec douche.",
        image: "https://cdn-cms0.hotelrunner.com/assets/photos/product/d996ea30-0434-438e-a253-fbdcdeedcbb4.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 38),
        amenities: ["Lit king", "Vue jardin", "Balcon", "Douche", "Wi-Fi", "TV câble", "Minibar", "Climatisation"],
      },
      {
        key: "chambre-deluxe-vue-piscine",
        title: "Chambre Deluxe vue piscine",
        description:
          "Grande chambre double climatisée avec vue piscine, télévision satellite à écran plat, minibar, plateau/bouilloire et coin salon.",
        image: "https://cdn-cms6.hotelrunner.com/assets/photos/product/d1720268-1910-4e15-80fe-90db85fc1e9e.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 38),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Plateau/bouilloire"],
      },
      {
        key: "suite-junior",
        title: "Suite Junior",
        description:
          "Suite Junior City View élégante et spacieuse, avec vue sur la ville, espace généreux et équipements haut de gamme.",
        image: "https://cdn-cms5.hotelrunner.com/assets/photos/product/f828b5b9-9ff3-4b62-93da-481a5df692e8.jpeg",
        meta: roomMeta(3, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue ville", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Equipements premium"],
      },
      {
        key: "suite-senior",
        title: "Suite Sénior",
        description:
          "Suite Sénior avec lit king, vue piscine, balcon, douche, Wi-Fi, TV satellite, machine à café, minibar, climatisation individuelle, peignoirs, sèche-cheveux, coffre-fort et bidet.",
        image: "https://cdn-cms5.hotelrunner.com/assets/photos/product/033db6a6-8a0a-436a-8756-c72a97f47426.jpg",
        meta: roomMeta(3, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Machine à café", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
    ],
  },
  "mogador-palace-agdal": {
    rooms: [
      {
        key: "chambre-superieure-vue-jardin",
        title: "Chambre Supérieure vue jardin",
        description:
          "Chambre double spacieuse et climatisée avec télévision satellite à écran plat, minibar, coffre-fort et chauffage.",
        image: "https://cdn-cms4.hotelrunner.com/assets/photos/product/f4753d6e-b65a-4881-b079-87869dfe6866.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 42),
        amenities: ["Lit king", "Vue jardin", "Balcon", "Douche", "Wi-Fi", "Minibar", "Climatisation", "Coffre-fort"],
      },
      {
        key: "chambre-superieure-vue-piscine",
        title: "Chambre Supérieure vue piscine",
        description:
          "Chambre double spacieuse et climatisée avec télévision satellite à écran plat, minibar, coffre-fort et chauffage.",
        image: "https://cdn-cms0.hotelrunner.com/assets/photos/product/18dc7e8f-1adf-41cd-9dc3-62bb262749fd.jpg",
        meta: roomMeta(3, 2, breakfastIncluded, 42),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
      {
        key: "chambre-superieure-twin-vue-jardin",
        title: "Chambre Supérieure Twin vue jardin",
        description:
          "Chambre twin spacieuse et climatisée avec télévision satellite à écran plat, minibar, coffre-fort et chauffage.",
        image: "https://cdn-cms0.hotelrunner.com/assets/photos/product/5e7c2f95-a4a9-4dc8-b0ba-4f4322746c64.jpg",
        meta: roomMeta(2, 2, breakfastIncluded, 42),
        amenities: ["Lits twin", "Vue jardin", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
      {
        key: "chambre-superieure-twin-vue-piscine",
        title: "Chambre Supérieure Twin vue piscine",
        description:
          "Chambre twin spacieuse et climatisée avec télévision satellite à écran plat, minibar, coffre-fort et chauffage.",
        image: "https://cdn-cms4.hotelrunner.com/assets/photos/product/6ed89349-4874-443d-85c4-dd6cc5251265.jpg",
        meta: roomMeta(2, 2, breakfastIncluded, 42),
        amenities: ["Lits twin", "Vue piscine", "Balcon", "Douche", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
      {
        key: "chambre-familiale-vue-jardin",
        title: "Chambre Familiale vue jardin",
        description:
          "Chambre familiale spacieuse et élégante avec vue jardin, pensée pour un séjour familial confortable et serein.",
        image: "https://cdn-cms0.hotelrunner.com/assets/photos/product/37d3db27-4298-4292-a665-f433cd4cdd1a.jpg",
        meta: roomMeta(4, 2, breakfastIncluded, 42),
        amenities: ["Lit double", "Vue jardin", "Balcon", "Wi-Fi", "TV satellite", "Climatisation", "Peignoirs", "Sèche-cheveux"],
      },
      {
        key: "chambre-familiale-vue-piscine",
        title: "Chambre Familiale vue piscine",
        description:
          "Chambre familiale confortable et lumineuse avec vue piscine, adaptée aux séjours en famille alliant détente et bien-être.",
        image: "https://cdn-cms0.hotelrunner.com/assets/photos/product/60dc6a03-266e-47fd-805b-114c85c79349.jpg",
        meta: roomMeta(4, 2, breakfastIncluded, 42),
        amenities: ["Lit double", "Vue piscine", "Balcon", "TV satellite", "Climatisation", "Peignoirs", "Sèche-cheveux", "Non-fumeur"],
      },
      {
        key: "chambre-triple-vue-jardin",
        title: "Chambre Triple vue jardin",
        description:
          "Chambre triple spacieuse et confortable avec vue jardin, conçue pour un séjour reposant.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/1db3df9a-11ea-4a5b-9b7c-63bb7a56d3e5.jpg",
        meta: roomMeta(3, 3, breakfastIncluded, 42),
        amenities: ["Lit double", "Vue jardin", "Balcon", "Accès internet", "Wi-Fi", "TV satellite", "Climatisation", "Non-fumeur"],
      },
      {
        key: "suite-vue-jardin",
        title: "Suite vue jardin",
        description:
          "Suite avec lit king, vue jardin, balcon, douche, Wi-Fi, TV satellite, machine à café, minibar, climatisation individuelle, peignoirs, sèche-cheveux, coffre-fort et bidet.",
        image: "https://cdn-cms1.hotelrunner.com/assets/photos/product/3e9cdc48-3de1-4537-8166-7609cb90d366.jpg",
        meta: roomMeta(3, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue jardin", "Balcon", "Machine à café", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
      {
        key: "suite-vue-piscine",
        title: "Suite vue piscine",
        description:
          "Suite avec lit king, vue piscine, balcon, douche, Wi-Fi, TV satellite, machine à café, minibar, climatisation individuelle, peignoirs, sèche-cheveux, coffre-fort et bidet.",
        image: "https://cdn-cms6.hotelrunner.com/assets/photos/product/e3fa8f7b-6201-4a24-ae30-60b7a23e2454.jpg",
        meta: roomMeta(3, 2, breakfastIncluded),
        amenities: ["Lit king", "Vue piscine", "Balcon", "Machine à café", "Wi-Fi", "TV satellite", "Minibar", "Coffre-fort"],
      },
    ],
  },
  "mogador-menzah": {
    rooms: [
      {
        key: "studio",
        title: "Studio",
        description:
          "Studio avec lit double, kitchenette, salle de bains avec douche, Wi-Fi, TV satellite, climatisation centrale et espace non-fumeur.",
        image: "https://cdn-cms3.hotelrunner.com/assets/photos/product/e7904f49-5995-4ec3-b793-b59ee6bed6a8.jpg",
        meta: roomMeta(3, 2, roomOnly),
        amenities: ["Lit double", "Kitchenette", "Douche", "Wi-Fi", "TV satellite", "Climatisation", "Non-fumeur"],
      },
      {
        key: "appartement-1-chambre",
        title: "Appartement 1 chambre",
        description:
          "Appartement une chambre avec lit double, kitchenette, salle de bains avec douche, Wi-Fi, TV satellite, climatisation centrale et espace non-fumeur.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/4983393f-4725-4ef8-a929-16c1b5c8c514.jpg",
        meta: roomMeta(4, 4, roomOnly),
        amenities: ["Lit double", "Kitchenette", "Douche", "Wi-Fi", "TV satellite", "Climatisation", "Non-fumeur"],
      },
      {
        key: "appartement-2-chambres",
        title: "Appartement 2 chambres",
        description:
          "Appartement deux chambres avec lit double, kitchenette, salle de bains avec douche, Wi-Fi, TV satellite, climatisation centrale et espace non-fumeur.",
        image: "https://cdn-cms2.hotelrunner.com/assets/photos/product/234fd888-7495-40e8-a993-d229283dd357.jpg",
        meta: roomMeta(6, 6, roomOnly),
        amenities: ["Lit double", "Kitchenette", "Douche", "Wi-Fi", "TV satellite", "Climatisation", "Non-fumeur"],
      },
    ],
  },
};

const hotelEntries = [
  {
    id: "grand-mogador-aqua-resort",
    slug: "grand-mogador-aqua-resort",
    name: "Grand Mogador Aqua Resort",
    tagline: "Resort Grand Mogador à Marrakech avec moteur de réservation officiel HotelRunner",
    description:
      "Adresse Grand Mogador référencée par le site officiel Mogador Hotels & Resorts dans la collection Marrakech. Les disponibilités, conditions et tarifs sont gérés par le moteur officiel Mogador Aqua Fun HotelRunner.",
    location: "Marrakech",
    rating: 5,
    image: customImages["grand-mogador-aqua-resort"],
    images: [
      customImages["grand-mogador-aqua-resort"],
      customImages["grand-mogador-aqua-resort-1"],
      customImages["grand-mogador-aqua-resort-2"],
      customImages["grand-mogador-aqua-resort-3"],
      customImages["mogador-marrakech-4"],
      customImages["mogador-marrakech-5"],
    ],
    amenities: [
      "Marrakech",
      "Réservation en ligne sécurisée",
      "Meilleurs tarifs et offres exclusives",
      "Gestion des réservations en ligne",
      "Service client Mogador",
      "Moteur HotelRunner officiel",
    ],
    services: [
      "Moteur HotelRunner dédié",
      "Réservation directe sécurisée",
      "Services client",
      "Gestion des réservations en ligne",
    ],
    restaurants: [],
    rooms: [
      {
        key: "direct-availability",
        title: "Chambres et suites disponibles en direct",
        description:
          "Les typologies, disponibilités, tarifs et conditions sont consultables dans le moteur officiel Mogador Aqua Fun HotelRunner.",
        image: customImages["grand-mogador-aqua-resort-1"],
        amenities: ["Réservation directe", "Disponibilités temps réel", "HotelRunner", "Marrakech"],
      },
    ],
  },
  {
    id: "grand-mogador-sea-view",
    slug: "grand-mogador-sea-view",
    name: "Grand Mogador Sea View",
    tagline: "Hôtel 5 étoiles certifié HotelCert International sur la baie de Tanger",
    description:
      "Situé sur la baie de Tanger, à cinq minutes du centre-ville, le Grand Mogador Sea View offre un accès direct à la plage et un panorama sur la mer et la montagne. Cet hôtel 5 étoiles certifié HotelCert International propose 81 chambres et suites, piscine extérieure, spa, hammam, sauna, fitness et espaces de réunion.",
    location: "Tanger",
    rating: 5,
    image: customImages["grand-mogador-sea-view"],
    images: [
      customImages["grand-mogador-sea-view"],
      customImages["grand-mogador-sea-view-1"],
      customImages["grand-mogador-sea-view-2"],
      customImages["grand-mogador-sea-view-3"],
      customImages["grand-mogador-sea-view-5"],
      customImages["grand-mogador-sea-view-6"],
      customImages["grand-mogador-sea-view-7"],
      customImages["grand-mogador-sea-view-8"],
      customImages["grand-mogador-sea-view-9"],
    ],
    amenities: [
      "HotelCert International",
      "Accès direct plage",
      "Piscine extérieure",
      "Piscine intérieure",
      "Spa",
      "Hammam",
      "Sauna",
      "Centre fitness",
      "Salon de coiffure",
      "Salon barbier",
      "Wi-Fi gratuit dans tout l'établissement",
      "Parking privé",
      "Centre d'affaires",
      "Salles de conférence",
    ],
    services: [
      "Réception 24/7",
      "Service en chambre 24/7",
      "Sécurité 24/7",
      "Blanchisserie",
      "Médecin sur demande",
      "Transfert sur demande",
      "3 salles de réunion jusqu'à 120 personnes en théâtre",
      "Equipe technique professionnelle 24/7",
    ],
    restaurants: [
      {
        id: "jouhara",
        name: "JOUHARA",
        image: customImages["grand-mogador-sea-view-4"],
        description: "Cuisine internationale au Grand Mogador Sea View Tanger.",
        signature: "Cuisine internationale",
      },
      {
        id: "khayma",
        name: "KHAYMA",
        image: customImages["mogador-marrakech-2"],
        description: "Cuisine marocaine dans l'esprit d'hospitalité Mogador.",
        signature: "Cuisine marocaine",
      },
      {
        id: "snack-bar-sea-view",
        name: "SNACK BAR",
        image: customImages["grand-mogador-sea-view-5"],
        description: "Bar bien-être et pauses légères, avec service en chambre disponible 24/7.",
        signature: "Bar bien-être",
      },
    ],
    rooms: [
      {
        key: "deluxe-mountain-view",
        title: "21 chambres Deluxe vue montagne",
        description:
          "Chambres Deluxe avec vue montagne, climatisation, minibar, télévision écran plat et téléphone.",
        image: customImages["grand-mogador-sea-view-3"],
        amenities: ["Vue montagne", "Climatisation", "Minibar", "TV écran plat"],
      },
      {
        key: "deluxe-sea-view",
        title: "24 chambres Deluxe vue mer",
        description:
          "Chambres Deluxe avec vue mer, pensées pour profiter de la baie de Tanger et du confort Mogador.",
        image: customImages["grand-mogador-sea-view-2"],
        amenities: ["Vue mer", "Wi-Fi", "Minibar", "Téléphone"],
      },
      {
        key: "junior-suite-sea-view",
        title: "15 Suites Junior vue mer",
        description:
          "Suites Junior vue mer alliant tradition, modernité, confort et bien-être.",
        image: customImages["grand-mogador-sea-view-1"],
        amenities: ["Suite junior", "Vue mer", "Salon", "Wi-Fi"],
      },
      {
        key: "junior-suite-mountain-view",
        title: "10 Suites Junior vue montagne",
        description:
          "Suites Junior vue montagne dans une atmosphère élégante et reposante.",
        image: customImages["grand-mogador-sea-view-6"],
        amenities: ["Suite junior", "Vue montagne", "Confort", "Climatisation"],
      },
      {
        key: "senior-suite-mountain-view",
        title: "10 Suites Senior vue montagne",
        description:
          "Suites Senior avec vue montagne, espaces généreux et prestations adaptées aux séjours premium.",
        image: customImages["grand-mogador-sea-view-1"],
        amenities: ["Suite senior", "Vue montagne", "Espace", "Bien-être"],
      },
      {
        key: "accessible-deluxe",
        title: "1 chambre Deluxe PMR vue montagne",
        description:
          "Chambre Deluxe vue montagne adaptée aux personnes à mobilité réduite.",
        image: customImages["grand-mogador-sea-view-3"],
        amenities: ["PMR", "Vue montagne", "Accessibilité", "Confort"],
      },
    ],
  },
  {
    id: "grand-mogador-menara",
    slug: "grand-mogador-menara",
    name: "Grand Mogador Menara",
    tagline: "Hôtel 5 étoiles sur l'Avenue Mohammed VI à Marrakech",
    description:
      "Inspiré de l'architecture marocaine traditionnelle, le Grand Mogador Menara est situé au coeur de la prestigieuse Avenue Mohammed VI, à quinze minutes de l'aéroport et de la gare. Il propose 244 chambres et suites, deux piscines, chambres climatisées avec TV écran plat, Wi-Fi gratuit, grande salle de bain, espace de travail, boutiques, garde d'enfants et parking gratuit sur place.",
    location: "Marrakech",
    rating: 5,
    image: customImages["grand-mogador-menara"],
    images: [
      customImages["grand-mogador-menara"],
      customImages["grand-mogador-menara-1"],
      customImages["grand-mogador-menara-2"],
      customImages["grand-mogador-menara-3"],
      customImages["grand-mogador-menara-4"],
      customImages["grand-mogador-menara-5"],
      customImages["grand-mogador-menara-6"],
      customImages["grand-mogador-menara-7"],
    ],
    amenities: [
      "Piscine extérieure",
      "Piscine intérieure",
      "Spa",
      "Hammam",
      "Cabines de massage",
      "Salon de coiffure",
      "Salon barbier",
      "Centre fitness",
      "Wi-Fi gratuit",
      "Parking gratuit sur place",
      "Grande salle de bain",
      "Espace de travail",
      "Boutiques",
      "Centre d'affaires",
      "Salles de conférence",
    ],
    services: [
      "Réception 24/24",
      "Service en chambre 24/24",
      "Sécurité 24/24",
      "Blanchisserie",
      "Médecin sur demande",
      "Transfert sur demande",
      "Service de garde d'enfants",
      "1 salle jusqu'à 250 personnes en théâtre et 5 salles de réunion",
      "Equipe technique professionnelle 24/7",
    ],
    restaurants: [
      {
        id: "badii-menara",
        name: "BADII",
        image: customImages["grand-mogador-menara-3"],
        description: "Restaurant de cuisine internationale au Grand Mogador Menara.",
        signature: "Cuisine internationale",
      },
      {
        id: "dar-dmana",
        name: "DAR DMANA",
        image: customImages["mogador-marrakech-2"],
        description: "Table marocaine dédiée aux saveurs traditionnelles.",
        signature: "Cuisine marocaine",
      },
      {
        id: "elbahia",
        name: "ELBAHIA",
        image: customImages["grand-mogador-sea-view-4"],
        description: "Cuisine méditerranéenne au coeur de Marrakech.",
        signature: "Cuisine méditerranéenne",
      },
      {
        id: "koutoubia-majorelle",
        name: "KOUTOUBIA & MAJORELLE",
        image: customImages["grand-mogador-menara-5"],
        description: "Snack, café et service en chambre disponible 24/24.",
        signature: "Snack & café",
      },
    ],
    rooms: [
      {
        key: "ambassador-suite",
        title: "1 Suite Ambassadeur",
        description:
          "Suite Ambassadeur au sein d'un hôtel qui combine tradition, modernité, espace et confort.",
        image: customImages["grand-mogador-menara-1"],
        amenities: ["Suite", "Espace", "Confort", "Wi-Fi"],
      },
      {
        key: "junior-suites",
        title: "5 Suites Junior",
        description:
          "Suites Junior avec espace de séjour et atmosphère marocaine contemporaine.",
        image: customImages["grand-mogador-menara-2"],
        amenities: ["Suite junior", "Espace", "Salle de bain", "Bureau"],
      },
      {
        key: "senior-suites",
        title: "3 Suites Senior",
        description:
          "Suites Senior pour les séjours premium au coeur de l'Avenue Mohammed VI.",
        image: customImages["grand-mogador-menara-1"],
        amenities: ["Suite senior", "Confort", "Wi-Fi", "TV écran plat"],
      },
      {
        key: "king-rooms",
        title: "21 chambres avec lit king-size",
        description:
          "Chambres avec lit king-size, grande salle de bain, espace de travail et Wi-Fi gratuit.",
        image: customImages["grand-mogador-menara-2"],
        amenities: ["Lit king-size", "Espace de travail", "Wi-Fi", "Salle de bain"],
      },
      {
        key: "twin-rooms",
        title: "214 chambres avec lits twin",
        description:
          "Chambres twin équipées et climatisées pour les séjours loisirs, famille ou business.",
        image: customImages["grand-mogador-menara"],
        amenities: ["Lits twin", "Climatisation", "TV écran plat", "Wi-Fi"],
      },
    ],
  },
  {
    id: "mogador-palace-agdal",
    slug: "mogador-palace-agdal",
    name: "Grand Mogador Agdal",
    tagline: "Hôtel 5 étoiles à Marrakech avec le Grand Palais des Congrès Agdal",
    description:
      "Surplombant les remparts de Marrakech et l'Atlas, le Grand Mogador Agdal dispose de 610 chambres et suites, deux piscines extérieures, deux piscines intérieures, spa, solarium, fitness, espaces enfants et du Grand Palais des Congrès Agdal: 6 000 m² sur 4 niveaux, capacité jusqu'à 5 000 personnes, amphithéâtre de 1 600 places, plénière de 500 places, 18 salles de sous-commission et 11 halls d'exposition.",
    location: "Marrakech",
    rating: 5,
    image: customImages["mogador-palace-agdal"],
    images: [
      customImages["mogador-palace-agdal"],
      customImages["mogador-palace-agdal-1"],
      customImages["mogador-palace-agdal-2"],
      customImages["mogador-palace-agdal-3"],
      customImages["mogador-palace-agdal-4"],
      customImages["mogador-palace-agdal-5"],
      customImages["mogador-palace-agdal-6"],
      customImages["mogador-palace-agdal-7"],
      customImages["mogador-palace-agdal-8"],
    ],
    amenities: [
      "Centre de congrès 6000 m²",
      "Capacité jusqu'à 5000 personnes",
      "Amphithéâtre 1600 places",
      "Plénière 500 places",
      "18 salles de sous-commission",
      "11 halls d'exposition",
      "Climatisation",
      "Coffre-fort",
      "Ascenseur",
      "Equipements PMR",
      "Téléphone",
      "TV",
      "2 piscines extérieures",
      "2 piscines intérieures",
      "Solarium",
      "Spa",
      "Sauna",
      "Massage",
      "2 hammams",
      "Centre fitness",
      "Wi-Fi",
      "Parking privé",
    ],
    services: [
      "Réception 24/7",
      "Service en chambre 24/7",
      "Sécurité 24/7",
      "Blanchisserie",
      "Médecin sur demande",
      "Centre d'affaires",
      "Transfert sur demande",
      "Equipe technique professionnelle 24/7",
      "Espace jeux pour enfants",
    ],
    restaurants: [
      {
        id: "al-badii-agdal",
        name: "AL BADII",
        image: customImages["mogador-palace-agdal-3"],
        description: "Cuisine internationale au Grand Mogador Agdal.",
        signature: "Cuisine internationale",
      },
      {
        id: "jardins-agdal",
        name: "LES JARDINS DE L'AGDAL",
        image: customImages["mogador-palace-agdal-4"],
        description: "Snack pour pauses et moments de détente.",
        signature: "Snack",
      },
      {
        id: "bahia-agdal",
        name: "BAHIA",
        image: customImages["mogador-palace-agdal-5"],
        description: "Café avec service en chambre disponible 24/7.",
        signature: "Café",
      },
    ],
    rooms: [
      {
        key: "twin-rooms-agdal",
        title: "435 chambres twin",
        description:
          "Chambres twin combinant tradition, modernité, espace et confort.",
        image: customImages["mogador-palace-agdal-2"],
        amenities: ["Lits twin", "TV écran plat", "Espace détente", "Salle de bain spacieuse"],
      },
      {
        key: "one-bed-rooms-agdal",
        title: "140 chambres avec un lit",
        description:
          "Chambres avec un lit, espace de travail, télévision écran plat et salle de bain spacieuse.",
        image: customImages["mogador-palace-agdal-1"],
        amenities: ["Un lit", "Espace de travail", "TV écran plat", "Salle de bain"],
      },
      {
        key: "suites-agdal",
        title: "35 suites",
        description:
          "Suites pensées pour les séjours d'affaires, événements et loisirs à Marrakech.",
        image: customImages["mogador-palace-agdal"],
        amenities: ["Suite", "Espace", "Confort", "Accès MICE"],
      },
    ],
  },
  {
    id: "mogador-menzah",
    slug: "mogador-menzah",
    name: "Mogador Menzah Appart Hotel",
    tagline: "Appart-hôtel à Marrakech avec studios, appartements, spa et piscine extérieure",
    description:
      "Situé sur l'Avenue Mohammed VI, au coeur du quartier de l'Hivernage et à dix minutes à pied du centre-ville, Mogador Menzah propose 196 appartements et studios climatisés pour 2 à 6 personnes avec balcon, salle de bain privative et kitchenette équipée. L'établissement dispose d'un spa, hammam, sauna, piscine extérieure, piscine enfants, Wi-Fi gratuit dans les espaces communs, bureau de change, bureau d'excursions et location de voitures.",
    location: "Marrakech",
    rating: 4,
    image: customImages["mogador-menzah"],
    images: [
      customImages["mogador-menzah"],
      customImages["mogador-menzah-1"],
      customImages["mogador-menzah-2"],
      customImages["mogador-menzah-3"],
      customImages["mogador-menzah-4"],
      customImages["mogador-menzah-5"],
      customImages["mogador-menzah-6"],
      customImages["mogador-menzah-7"],
      customImages["mogador-menzah-8"],
    ],
    amenities: [
      "Studios climatisés",
      "Kitchenette équipée",
      "Balcon",
      "Piscine extérieure",
      "Piscine enfants",
      "Spa",
      "Hammam",
      "Sauna",
      "3 cabines de massage",
      "Salon de coiffure",
      "Wi-Fi espaces communs",
      "Centre d'affaires",
      "Supérette",
      "Jardins et parcs enfants",
      "Location de voitures",
    ],
    services: [
      "Réception 24h/7",
      "Bureau de change 24h/7",
      "Bureau d'excursions",
      "Location de voiture",
      "Jardins et parcs pour enfants",
      "Mogador I: 110 m², jusqu'à 100 personnes en théâtre",
      "Menzah: 84 m², jusqu'à 80 personnes en théâtre",
      "Equipe technique professionnelle 24/7",
    ],
    restaurants: [
      {
        id: "menzah-snack",
        name: "Menzah snack",
        image: customImages["mogador-menzah-3"],
        description: "Snack de l'appart-hôtel Mogador Menzah.",
        signature: "Restaurant",
      },
    ],
    rooms: [
      {
        key: "studios-menzah",
        title: "27 studios",
        description:
          "Studios climatisés avec balcon, salle de bain privative et kitchenette équipée.",
        image: customImages["mogador-menzah"],
        amenities: ["Studio", "Kitchenette", "Balcon", "Climatisation"],
      },
      {
        key: "one-bedroom-apartments-menzah",
        title: "146 appartements avec 1 salon et 1 chambre",
        description:
          "Appartements avec salon et chambre, adaptés aux séjours loisirs, business et longs séjours.",
        image: customImages["mogador-menzah-1"],
        amenities: ["Salon", "1 chambre", "Kitchenette", "Wi-Fi communs"],
      },
      {
        key: "two-bedroom-apartments-menzah",
        title: "18 appartements avec 2 chambres et 1 salon",
        description:
          "Appartements deux chambres avec salon, pour familles ou séjours en groupe.",
        image: customImages["mogador-menzah-5"],
        amenities: ["2 chambres", "Salon", "Balcon", "Famille"],
      },
      {
        key: "suites-menzah",
        title: "5 suites",
        description:
          "Suites spacieuses de l'appart-hôtel Mogador Menzah, entre tradition, modernité et confort.",
        image: customImages["mogador-menzah-1"],
        amenities: ["Suite", "Espace", "Kitchenette", "Confort"],
      },
    ],
  },
];

export const hotels = hotelEntries.map((hotel) => ({
  ...hotel,
  ...(hotelRunnerData[hotel.slug] || {}),
}));

export const experiences = [
  {
    id: "bien-etre",
    title: "Spa & Bien-être",
    description:
      "Hammams, saunas, jacuzzis, cabines de massage et rituels inspirés des traditions marocaines pour une parenthèse de relaxation.",
    image: customImages["mogador-marrakech-1"],
    category: "wellness",
  },
  {
    id: "gastronomie",
    title: "Restauration Mogador",
    description:
      "Restaurants dédiés à la cuisine marocaine, internationale et méditerranéenne, avec cafés, snacks et service en chambre selon établissement.",
    image: customImages["mogador-marrakech-2"],
    category: "dining",
  },
  {
    id: "mice",
    title: "Réunions & conventions",
    description:
      "Espaces modulables, salles de conférence, amphithéâtre, halls d'exposition et équipes techniques pour séminaires, congrès, galas et événements privés.",
    image: customImages["mogador-palace-agdal-4"],
    category: "activities",
  },
  {
    id: "sejour-famille",
    title: "Séjours famille",
    description:
      "Studios, appartements, chambres twin, piscines, espaces enfants et services pratiques pour familles et longs séjours.",
    image: customImages["mogador-menzah-1"],
    category: "local",
  },
  {
    id: "detente-plage",
    title: "Baie de Tanger",
    description:
      "Accès direct à la plage, vues mer et montagne, piscine extérieure et espaces bien-être au Grand Mogador Sea View Tanger.",
    image: customImages["grand-mogador-sea-view-2"],
    category: "wellness",
  },
  {
    id: "marrakech-city",
    title: "Marrakech affaires & loisirs",
    description:
      "Adresses situées sur l'Avenue Mohammed VI, proches de l'aéroport, de la gare, des quartiers historiques et des grands lieux d'événements.",
    image: customImages["grand-mogador-menara"],
    category: "local",
  },
];

export const offers = [
  {
    id: "direct-booking",
    title: "Réservation directe officielle",
    description:
      "Réservez sur les moteurs HotelRunner officiels Mogador pour accéder aux disponibilités réelles, aux tarifs directs et à une réservation sécurisée.",
    discount: "Direct",
    validUntil: "Selon disponibilité HotelRunner",
    hotel: "",
    image: customImages["hero-0"],
    benefits: ["Meilleurs tarifs et offres exclusives", "Réservation en ligne sécurisée", "Gestion des réservations en ligne"],
  },
  {
    id: "mice-agdal",
    title: "MICE & Congrès Agdal",
    description:
      "Organisez réunions, congrès, galas, conférences et événements jusqu'à 5000 personnes avec le Grand Palais des Congrès Agdal.",
    discount: "MICE",
    validUntil: "Sur demande événementielle",
    hotel: "mogador-palace-agdal",
    image: customImages["mogador-palace-agdal-4"],
    benefits: ["6000 m² sur 4 niveaux", "Capacité jusqu'à 5000 personnes", "Amphithéâtre 1600 places"],
  },
  {
    id: "sea-view-tanger",
    title: "Sea View Tanger",
    description:
      "Séjournez sur la baie de Tanger avec accès direct à la plage, vues mer et montagne, spa, fitness et restauration sur place.",
    discount: "Tanger",
    validUntil: "Selon disponibilité HotelRunner",
    hotel: "grand-mogador-sea-view",
    image: customImages["grand-mogador-sea-view-2"],
    benefits: ["Accès direct plage", "81 chambres et suites", "3 salles de réunion"],
  },
  {
    id: "menara-marrakech",
    title: "Menara Marrakech",
    description:
      "Une adresse 5 étoiles sur l'Avenue Mohammed VI, avec piscines intérieure et extérieure, spa, restaurants et espaces business.",
    discount: "Marrakech",
    validUntil: "Selon disponibilité HotelRunner",
    hotel: "grand-mogador-menara",
    image: customImages["grand-mogador-menara"],
    benefits: ["244 chambres et suites", "Deux piscines", "1 salle jusqu'à 250 personnes"],
  },
  {
    id: "menzah-long-stay",
    title: "Menzah Appart Hotel",
    description:
      "Studios et appartements à Marrakech avec kitchenette, balcon, piscine extérieure, spa, hammam et services de long séjour.",
    discount: "Appart-hôtel",
    validUntil: "Selon disponibilité HotelRunner",
    hotel: "mogador-menzah",
    image: customImages["mogador-menzah"],
    benefits: ["196 appartements", "Kitchenettes équipées", "Piscine enfants"],
  },
  {
    id: "wellness-mogador",
    title: "Spa & bien-être",
    description:
      "Profitez des hammams, saunas, piscines intérieures, cabines de massage et espaces de relaxation disponibles selon établissement.",
    discount: "Wellness",
    validUntil: "Selon établissement",
    hotel: "",
    image: customImages["mogador-marrakech-1"],
    benefits: ["Hammam", "Sauna", "Cabines de massage"],
  },
];

export const testimonials = [
  {
    name: "Site officiel Mogador",
    location: "Réservation directe",
    text:
      "La réservation sur le site officiel donne accès aux meilleurs tarifs, aux offres exclusives et à une réservation en ligne sécurisée.",
    rating: 5,
  },
  {
    name: "Mogador Hotels & Resorts",
    location: "Maroc",
    text:
      "Le groupe présente 5 destinations, 12 hôtels, plus de 3000 chambres, 5000 lits, 1800 employés et 70 salles de réunion.",
    rating: 5,
  },
  {
    name: "Mogador for Business",
    location: "MICE",
    text:
      "Des espaces modulables, des salles équipées et des équipes expérimentées accompagnent réunions, congrès, galas, mariages et événements corporate.",
    rating: 5,
  },
];
