"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Buildings, ForkKnife, Waves } from "@phosphor-icons/react";
import { customImages } from "@/lib/custom-images";
import { Link } from "@/lib/navigation";

const content = {
  fr: {
    eyebrow: "L'univers Mogador",
    title: "Plus qu'un hôtel : un art de vivre marocain.",
    body: "Mogador Hotels & Resorts symbolise une tradition sublimée au service d'un accueil exigeant, d'une qualité constante et d'une expérience profondément marocaine.",
    cta: "Découvrir l'histoire",
    cards: [
      ["Spa & bien-être", "Hammams, saunas, jacuzzis et massages inspirés des rituels marocains pour reconnecter le corps et l'esprit.", customImages['mogador-palace-1']],
      ["Restaurants Mogador", "Cuisine marocaine, tables internationales, brunchs et dîners dans des espaces conçus pour savourer le moment.", customImages['mogador-palace-3']],
      ["Réunions & conventions", "70 salles de réunion, espaces modulables et équipes expérimentées pour créer des événements professionnels mémorables.", customImages['mogador-palace-agdal']],
    ],
  },
  en: {
    eyebrow: "The Mogador universe",
    title: "More than a hotel: a Moroccan way of life.",
    body: "Mogador Hotels & Resorts symbolizes tradition elevated through demanding hospitality, consistent quality and a deeply Moroccan experience.",
    cta: "Discover the story",
    cards: [
      ["Spa & Wellness", "Hammams, saunas, jacuzzis and massages inspired by Moroccan rituals to reconnect body and mind.", customImages['mogador-palace-1']],
      ["Mogador Restaurants", "Moroccan cuisine, international tables, brunches and dinners in spaces designed to savor the moment.", customImages['mogador-palace-3']],
      ["Meetings & Conventions", "70 meeting rooms, modular venues and experienced teams for memorable professional events.", customImages['mogador-palace-agdal']],
    ],
  },
  ar: {
    eyebrow: "عالم موكادور",
    title: "أكثر من فندق: أسلوب حياة مغربي.",
    body: "تمثل موكادور تقاليد مغربية راقية في خدمة ضيافة دقيقة وجودة مستمرة وتجربة أصيلة.",
    cta: "اكتشف القصة",
    cards: [
      ["السبا والعافية", "حمامات وساونا وجاكوزي وتدليك مستوحى من الطقوس المغربية لإعادة توازن الجسد والروح.", customImages['mogador-palace-1']],
      ["مطاعم موكادور", "مطبخ مغربي وأطباق عالمية وبرنش وعشاء في فضاءات مصممة للاستمتاع باللحظة.", customImages['mogador-palace-3']],
      ["الاجتماعات والمؤتمرات", "70 قاعة اجتماع ومساحات مرنة وفرق خبيرة لإنجاح الفعاليات المهنية.", customImages['mogador-palace-agdal']],
    ],
  },
};

const icons = [Waves, ForkKnife, Buildings];

export function MogadorUniverse() {
  const locale = useLocale() as keyof typeof content;
  const copy = content[locale] || content.fr;

  return (
    <section className="mogador-universe">
      <div className="mogador-universe-inner">
        <div className="mogador-universe-header text-center" data-cinema-reveal>
          <span className="block">{copy.eyebrow}</span>
          <h2 className="section-title">{copy.title}</h2>
          <p className="max-w-[64ch] mx-auto">{copy.body}</p>
          <Link href="/magazine" className="btn-primary magnetic mt-6 inline-block">
            {copy.cta} <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className="mogador-universe-grid">
          {copy.cards.map(([title, body, image], index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={title}
                data-cinema-reveal
                whileHover={{ y: -10, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                className="mogador-universe-card"
              >
                <div className="mogador-universe-image" data-depth-layer="24" style={{ backgroundImage: `url('${image}')` }} />
                <div className="mogador-universe-body">
                  <Icon size={22} weight="duotone" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
