"use client";

import { useTranslations, useLocale } from "next-intl";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { ArrowRight, Clock, Tag } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";

const articles = [
  {
    id: 1,
    slug: "guide-souks-marrakech",
    category: "guide",
    image: customImages['magazine-1'],
    title: { fr: "Guide des Souks de Marrakech", en: "Marrakech Souk Guide", ar: "دليل أسواق مراكش" },
    excerpt: { fr: "Perdez-vous dans les ruelles parfumées des souks de Marrakech. Tapis berbères, lanternes ciselées, bijoux touaregs : chaque étal raconte une histoire.", en: "Get lost in the fragrant alleys of Marrakech's souks. Berber rugs, carved lanterns, Tuareg jewelry: every stall tells a story.", ar: "اهد في أزقة أسواق مراكش العطرة. السجاد البربري والفوانيس المنقوشة والمجوهرات الطوارقية: كل متجر يحكي قصة." },
    readTime: "5",
  },
  {
    id: 2,
    slug: "hammam-bien-etre-rituels",
    category: "experience",
    image: customImages['magazine-2'],
    title: { fr: "Hammam & Bien-être : Rituels d'Éternité", en: "Hammam & Wellness: Timeless Rituals", ar: "الحمام والعافية: طقوس خالدة" },
    excerpt: { fr: "Le hammam marocain est bien plus qu'un bain de vapeur. C'est un rituel de purification ancestral qui nettoie le corps, libère l'esprit et renoue avec la tradition.", en: "The Moroccan hammam is more than a steam bath. It's an ancestral purification ritual that cleanses the body, frees the mind, and reconnects with tradition.", ar: "الحمام المغربي أكثر من مجرد حمام بخار. إنه طقوس تطهير قديمة تطهر الجسد وتحرر العقل وتعید الاتصال بالتقاليد." },
    readTime: "7",
  },
  {
    id: 3,
    slug: "tanger-perle-detroit",
    category: "inspiration",
    image: customImages['magazine-3'],
    title: { fr: "Tanger : La Perle du Détroit", en: "Tangier: The Pearl of the Strait", ar: "طنجة: لؤلؤة المضيق" },
    excerpt: { fr: "Entre océan Atlantique et mer Méditerranée, Tanger a toujours été une muse pour les artistes. Découvrez pourquoi cette ville inspire depuis des siècles.", en: "Between the Atlantic Ocean and the Mediterranean Sea, Tangier has always been a muse for artists. Discover why this city has inspired for centuries.", ar: "بين المحيط الأطلسي والبحر الأبيض المتوسط، كانت طنجة دائمًا مصدر إلهام للفنانين. اكتشف لماذا تلهم هذه المدينة منذ قرون." },
    readTime: "4",
  },
  {
    id: 4,
    slug: "diner-chandelles-desert",
    category: "guide",
    image: customImages['magazine-4'],
    title: { fr: "Dîner aux Chandelles dans le Désert", en: "Candlelit Dinner in the Desert", ar: "عشاء على ضوء الشموع في الصحراء" },
    excerpt: { fr: "Vivez une expérience unique : un dîner gastronomique sous les étoiles du Sahara. Entre silence absolu et ciel infini, chaque instant devient magique.", en: "Experience a unique evening: a gourmet dinner under the Sahara stars. Between absolute silence and infinite sky, every moment becomes magical.", ar: "عش تجربة فريدة: عشاء فاخر تحت نجوم الصحراء الكبرى. بين الصمت المطلق والسماء اللامتناهية، تصبح كل لحظة سحرية." },
    readTime: "6",
  },
  {
    id: 5,
    slug: "art-table-marocaine",
    category: "experience",
    image: customImages['magazine-5'],
    title: { fr: "L'Art de la Table Marocaine", en: "The Art of the Moroccan Table", ar: "فن المائدة المغربية" },
    excerpt: { fr: "Du couscous royal à la pastilla sucrée-salée, la gastronomie marocaine est un festin pour les sens. Plongez dans les saveurs qui font la fierté du Royaume.", en: "From royal couscous to sweet-savory pastilla, Moroccan gastronomy is a feast for the senses. Dive into the flavors that make the Kingdom proud.", ar: "من الكسكس الملكي إلى البسطيلة الحلوة المالحة، المطبخ المغربي وليمة للحواس. انغمس في النكهات التي تجعل المملكة تفخر." },
    readTime: "5",
  },
  {
    id: 6,
    slug: "marrakech-tradition-modernite",
    category: "inspiration",
    image: customImages['magazine-6'],
    title: { fr: "Marrakech : Entre Tradition et Modernité", en: "Marrakech: Between Tradition and Modernity", ar: "مراكش: بين التقاليد والحداثة" },
    excerpt: { fr: "La ville ocre ne cesse de se réinventer. Entre riads ancestraux et galeries contemporaines, Marrakech offre un dialogue fascinant entre passé et futur.", en: "The ochre city constantly reinvents itself. Between ancestral riads and contemporary galleries, Marrakech offers a fascinating dialogue between past and future.", ar: "المدينة الحمراء تعيد اختراع نفسها باستمرار. بين الرياضات العريقة والمعارض المعاصرة، تقدم مراكش حوارًا رائعًا بين الماضي والمستقبل." },
    readTime: "8",
  },
];

const categories = [
  { key: "guide", label: { fr: "Guides", en: "Guides", ar: "أدلة" } },
  { key: "experience", label: { fr: "Expériences", en: "Experiences", ar: "تجارب" } },
  { key: "inspiration", label: { fr: "Inspirations", en: "Inspirations", ar: "إلهام" } },
];

export default function MagazinePage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Éditorial · Guides · Inspiration" : locale === "en" ? "Editorial · Guides · Inspiration" : "افتتاحية · أدلة · إلهام"}
        title={t("magazine.title")}
        subtitle={t("magazine.subtitle")}
        image={customImages['magazine-featured']}
        ctaLabel={t("magazine.read_more")}
        ctaHref="/magazine"
        compactTitle
      />

      {/* Featured editorial */}
      <section className="py-12 bg-background">
        <Container>
          <article className="max-w-5xl mx-auto">
            <div className="relative h-[420px] md:h-[520px] rounded-3xl overflow-hidden mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={customImages['magazine-featured']} alt="Featured" loading="eager" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-10">
                <span className="inline-block text-[0.55rem] uppercase tracking-[0.3em] text-amber-300/80 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full mb-4">
                  {locale === "fr" ? "Éditorial" : locale === "en" ? "Editorial" : "افتتاحية"}
                </span>
                <h2 className="text-3xl md:text-5xl font-display text-white tracking-tight">
                  {locale === "fr" ? "L'Âme Marocaine : Voyage au Cœur du Luxe Authentique" : locale === "en" ? "The Moroccan Soul: Journey into Authentic Luxury" : "الروح المغربية: رحلة في قلب الفخامة الأصيلة"}
                </h2>
              </div>
            </div>

            <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
              <p className="first-letter:text-5xl first-letter:font-display first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                {locale === "fr"
                  ? "Le Maroc est un pays qui ne se visite pas : il se ressent. Dès les premières lueurs du matin sur les remparts de la médina, lorsque la lumière ocre embrase les façades de terre et que l'air s'emplit du parfum des épices, on comprend que chaque instant ici est une invitation à ralentir."
                  : locale === "en"
                  ? "Morocco is not a country to visit: it is a country to feel. From the first morning light on the medina ramparts, when the ochre glow ignites the earthen facades and the air fills with the scent of spices, you understand that every moment here is an invitation to slow down."
                  : "المغرب ليس بلداً يُزار: إنه بلد يُحس. من أول ضوء صباحي على أسوار المدينة القديمة، عندما يضيء الوهج المغربي الواجهات الترابية ويمتلئ الهواء برائحة البهارات، تدرك أن كل لحظة هنا هي دعوة للتمهل."}
              </p>

              <div className="py-6 px-8 border-l-2 border-primary/30 bg-muted/30 rounded-r-2xl italic text-lg text-foreground/80 font-serif">
                &ldquo;{locale === "fr" ? "Le luxe véritable n'est pas dans ce que l'on possède, mais dans ce que l'on prend le temps de vivre." : locale === "en" ? "True luxury is not in what you own, but in what you take the time to experience." : "الفخامة الحقيقية ليست فيما تملك، بل فيما تأخذ الوقت الكافي لتعيشه."}&rdquo;
              </div>

              <p>
                {locale === "fr"
                  ? "C'est cette philosophie qui anime chaque établissement Mogador. Derrière chaque porte sculptée à la main, chaque zellige posé un à un par des artisans d'exception, chaque tajine mijoté avec des produits du terroir, il y a une histoire : celle d'un Maroc qui conjugue tradition séculaire et art de vivre contemporain. Dans nos hôtels, le voyage devient une expérience sensorielle totale. Le thé à la menthe servi à l'arrivée n'est pas un simple geste d'accueil : c'est un rituel qui vous ancre dans l'instant présent. Les soirées au coin du feu dans nos lounges ne sont pas de simples pauses : ce sont des moments suspendus où le temps semble retenir son souffle."
                  : locale === "en"
                  ? "This philosophy drives every Mogador establishment. Behind every hand-carved door, each zellige tile placed one by one by master craftsmen, every tagine simmered with local ingredients, there is a story: that of a Morocco that blends centuries-old tradition with a contemporary art of living. In our hotels, travel becomes a total sensory experience. The mint tea served upon arrival is not just a welcoming gesture: it is a ritual that anchors you in the present moment. The evenings by the fireplace in our lounges are not mere pauses: they are suspended moments where time seems to hold its breath."
                  : "هذه الفلسفة تقود كل مؤسسة من مؤسسات موغادور. خلف كل باب منحوت يدويًا، وكل زليج موضوع واحدًا تلو الآخر على يد حرفيين مهرة، وكل طاجين طُهي ببطء مع مكونات محلية، هناك قصة: قصة مغرب يمزج بين التقاليد العريقة وفن الحياة المعاصر. في فنادقنا، يصبح السفر تجربة حسية شاملة. الشاي بالنعناع الذي يُقدم عند الوصول ليس مجرد لفتة ترحيبية: إنه طقوس ترسخك في اللحظة الحالية. الأمسيات بجانب المدفأة في صالاتنا ليست مجرد فترات راحة: إنها لحظات معلقة حيث يبدو أن الزمن يحبس أنفاسه."}
              </p>
            </div>
          </article>
        </Container>
      </section>

      <section className="py-12 md:py-12">
        <Container>
          <div className="flex flex-wrap items-center gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                className="px-5 py-2.5 text-sm font-medium rounded-full border border-border bg-card hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
              >
                <Tag size={14} className="inline mr-1.5" />
                {cat.label[locale as keyof typeof cat.label]}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <StaggerItem key={article.id}>
                <div className="group rounded-3xl overflow-hidden border border-border bg-card transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
                  <div className="relative h-52 md:h-60 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.image}
                      alt={article.title[locale as keyof typeof article.title]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge
                        variant="outline"
                        className="text-background/70 border-background/20 bg-background/10 backdrop-blur-sm"
                      >
                        {categories.find(c => c.key === article.category)?.label[locale as keyof typeof article.title]}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-background/60">
                      <Clock size={12} />
                      <span>{article.readTime} min</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display mb-2 group-hover:text-primary transition-colors duration-300">
                      {article.title[locale as keyof typeof article.title]}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {article.excerpt[locale as keyof typeof article.excerpt]}
                    </p>
                    <Link
                      href={`/magazine/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors group/link"
                    >
                      {t("magazine.read_more")}
                      <ArrowRight
                        size={14}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 text-center">
            <Button variant="outline" size="lg">
              {locale === "fr"
                ? "Voir plus d'articles"
                : locale === "en"
                ? "See more articles"
                : "عرض المزيد من المقالات"}
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
