import { customImages } from "@/lib/custom-images";
import type { Locale } from "@/lib/site";

export type MagazineArticle = {
  slug: string;
  category: "guide" | "experience" | "inspiration";
  image: string;
  readTime: string;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  body: Record<Locale, string[]>;
};

export const magazineArticles: MagazineArticle[] = [
  {
    slug: "guide-souks-marrakech",
    category: "guide",
    image: customImages["magazine-1"],
    readTime: "5",
    title: { fr: "Guide des Souks de Marrakech", en: "Marrakech Souk Guide", ar: "دليل أسواق مراكش" },
    excerpt: { fr: "Perdez-vous dans les ruelles parfumées des souks de Marrakech. Tapis berbères, lanternes ciselées, bijoux touaregs : chaque étal raconte une histoire.", en: "Get lost in the fragrant alleys of Marrakech's souks. Berber rugs, carved lanterns, Tuareg jewelry: every stall tells a story.", ar: "تجوّل في أزقة أسواق مراكش العطرة حيث يحكي كل بساط وفانوس وحلي قصة." },
    body: {
      fr: ["Les souks de Marrakech se découvrent lentement, au rythme des parfums d'épices, du cuivre martelé et des portes sculptées.", "Depuis un séjour Mogador, partez accompagné ou en liberté pour rencontrer artisans, créateurs et maisons de tradition."],
      en: ["Marrakech souks are best discovered slowly, through spice scents, hammered copper and carved doors.", "From a Mogador stay, explore with a guide or independently to meet artisans, makers and historic houses."],
      ar: ["تُكتشف أسواق مراكش ببطء عبر روائح التوابل والنحاس والأبواب المنحوتة.", "من إقامة موكادور، انطلق مع مرشد أو بحرية للقاء الحرفيين ودور التراث."],
    },
  },
  {
    slug: "hammam-bien-etre-rituels",
    category: "experience",
    image: customImages["magazine-2"],
    readTime: "7",
    title: { fr: "Hammam & Bien-être : Rituels d'Éternité", en: "Hammam & Wellness: Timeless Rituals", ar: "الحمام والعافية: طقوس خالدة" },
    excerpt: { fr: "Le hammam marocain est bien plus qu'un bain de vapeur. C'est un rituel de purification ancestral qui nettoie le corps, libère l'esprit et renoue avec la tradition.", en: "The Moroccan hammam is more than a steam bath. It is an ancestral purification ritual that cleanses the body, frees the mind, and reconnects with tradition.", ar: "الحمام المغربي أكثر من بخار؛ إنه طقس تطهير عريق للجسد والروح." },
    body: {
      fr: ["Le bien-être marocain repose sur la chaleur, l'eau, les gestes précis et les huiles parfumées.", "Chez Mogador, cette tradition devient une expérience accessible, élégante et profondément sensorielle."],
      en: ["Moroccan wellness is built around heat, water, precise gestures and fragrant oils.", "At Mogador, this tradition becomes an accessible, elegant and deeply sensory experience."],
      ar: ["ترتكز العافية المغربية على الحرارة والماء واللمسات الدقيقة والزيوت العطرة.", "في موكادور تصبح هذه التقاليد تجربة أنيقة وحسية."],
    },
  },
  {
    slug: "tanger-perle-detroit",
    category: "inspiration",
    image: customImages["magazine-3"],
    readTime: "4",
    title: { fr: "Tanger : La Perle du Détroit", en: "Tangier: The Pearl of the Strait", ar: "طنجة: لؤلؤة المضيق" },
    excerpt: { fr: "Entre océan Atlantique et mer Méditerranée, Tanger a toujours été une muse pour les artistes. Découvrez pourquoi cette ville inspire depuis des siècles.", en: "Between the Atlantic Ocean and the Mediterranean Sea, Tangier has always been a muse for artists. Discover why this city has inspired for centuries.", ar: "بين الأطلسي والمتوسط، كانت طنجة مصدر إلهام للفنانين منذ قرون." },
    body: {
      fr: ["Tanger offre une lumière unique, entre mer, collines et cultures qui se croisent.", "Un séjour Mogador y devient une parenthèse méditerranéenne, entre promenade, table et panorama."],
      en: ["Tangier offers a unique light between sea, hills and intersecting cultures.", "A Mogador stay becomes a Mediterranean pause of walks, dining and views."],
      ar: ["تقدم طنجة ضوءاً فريداً بين البحر والتلال وتلاقي الثقافات.", "تصبح إقامة موكادور هناك لحظة متوسطية من المشي والمائدة والإطلالات."],
    },
  },
  {
    slug: "diner-chandelles-desert",
    category: "inspiration",
    image: customImages["magazine-4"],
    readTime: "6",
    title: { fr: "Dîner aux Chandelles dans le Désert", en: "Candlelit Dinner in the Desert", ar: "عشاء على ضوء الشموع في الصحراء" },
    excerpt: { fr: "Vivez une expérience unique : un dîner gastronomique sous les étoiles du Sahara. Entre silence absolu et ciel infini, chaque instant devient magique.", en: "Experience a unique evening: a gourmet dinner under the Sahara stars. Between absolute silence and infinite sky, every moment becomes magical.", ar: "عشاء فاخر تحت نجوم الصحراء حيث يتحول الصمت والسماء إلى لحظة ساحرة." },
    body: {
      fr: ["Le désert transforme le repas en souvenir durable: lumière basse, service attentif et horizon infini.", "Notre conciergerie peut orienter les hôtes vers des expériences locales sélectionnées."],
      en: ["The desert turns dinner into a lasting memory: low light, attentive service and infinite horizon.", "Our concierge can guide guests toward curated local experiences."],
      ar: ["تحول الصحراء العشاء إلى ذكرى دائمة: ضوء خافت وخدمة دقيقة وأفق لا ينتهي.", "يمكن للكونسيرج توجيه الضيوف نحو تجارب محلية مختارة."],
    },
  },
  {
    slug: "art-table-marocaine",
    category: "experience",
    image: customImages["magazine-5"],
    readTime: "5",
    title: { fr: "L'Art de la Table Marocaine", en: "The Art of the Moroccan Table", ar: "فن المائدة المغربية" },
    excerpt: { fr: "Du couscous royal à la pastilla sucrée-salée, la gastronomie marocaine est un festin pour les sens. Plongez dans les saveurs qui font la fierté du Royaume.", en: "From royal couscous to sweet-savory pastilla, Moroccan gastronomy is a feast for the senses. Dive into the flavors that make the Kingdom proud.", ar: "من الكسكس الملكي إلى البسطيلة، المطبخ المغربي وليمة للحواس." },
    body: {
      fr: ["La table marocaine mêle générosité, épices, lenteur et hospitalité.", "Chez Mogador, la restauration doit prolonger l'expérience du séjour et donner envie de revenir."],
      en: ["The Moroccan table blends generosity, spices, slowness and hospitality.", "At Mogador, dining extends the stay experience and creates a reason to return."],
      ar: ["تمزج المائدة المغربية الكرم والتوابل والبطء والضيافة.", "في موكادور تمتد تجربة الإقامة إلى المطعم وتخلق سبباً للعودة."],
    },
  },
  {
    slug: "marrakech-tradition-modernite",
    category: "guide",
    image: customImages["magazine-6"],
    readTime: "8",
    title: { fr: "Marrakech : Entre Tradition et Modernité", en: "Marrakech: Between Tradition and Modernity", ar: "مراكش: بين التقاليد والحداثة" },
    excerpt: { fr: "La ville ocre ne cesse de se réinventer. Entre riads ancestraux et galeries contemporaines, Marrakech offre un dialogue fascinant entre passé et futur.", en: "The ochre city constantly reinvents itself. Between ancestral riads and contemporary galleries, Marrakech offers a fascinating dialogue between past and future.", ar: "مراكش تعيد ابتكار نفسها بين الرياضات العريقة والمعارض المعاصرة." },
    body: {
      fr: ["Marrakech conjugue patrimoine vivant, design contemporain, jardins et adresses créatives.", "Un séjour réussi alterne médina, pause bien-être, table marocaine et moments de calme."],
      en: ["Marrakech blends living heritage, contemporary design, gardens and creative addresses.", "A successful stay alternates medina discovery, wellness, Moroccan dining and quiet moments."],
      ar: ["تمزج مراكش التراث الحي والتصميم المعاصر والحدائق والعناوين الإبداعية.", "الإقامة الناجحة تجمع المدينة القديمة والعافية والمائدة المغربية والهدوء."],
    },
  },
];

export function getMagazineArticle(slug: string) {
  return magazineArticles.find((article) => article.slug === slug);
}
