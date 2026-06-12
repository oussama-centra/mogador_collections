"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Car, ForkKnife, MoonStars, Waves } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { customImages } from "@/lib/custom-images";

const content = {
  fr: {
    eyebrow: "Séjour signature",
    title: "Un séjour qui se lit comme un scénario VIP.",
    body: "Au lieu d'une simple réservation, proposez au client une séquence émotionnelle claire : arrivée fluide, chambre choisie, table réservée, moment bien-être, souvenir final.",
    cta: "Demander un séjour sur mesure",
    steps: [
      ["Arrivée privée", "Transfert, bagages et accueil préparés avant l'entrée.", customImages['mogador-marrakech-1']],
      ["Chambre choisie", "Vue, ambiance, literie et détails selon l'occasion.", customImages['mogador-marrakech-2']],
      ["Table & rituel", "Dîner signature, spa marocain ou moment romantique.", customImages['mogador-marrakech-3']],
      ["Dernier privilège", "Départ tardif, cadeau local ou attention personnalisée.", customImages['mogador-marrakech-4']],
    ],
  },
  en: {
    eyebrow: "Signature stay",
    title: "A stay that reads like a VIP screenplay.",
    body: "Instead of a simple reservation, sell an emotional sequence: effortless arrival, selected room, reserved table, wellness moment, final memory.",
    cta: "Request a tailored stay",
    steps: [
      ["Private arrival", "Transfer, luggage and welcome prepared before entrance.", customImages['mogador-marrakech-1']],
      ["Chosen room", "View, mood, bedding and details matched to the occasion.", customImages['mogador-marrakech-2']],
      ["Table & ritual", "Signature dinner, Moroccan spa or romantic moment.", customImages['mogador-marrakech-3']],
      ["Final privilege", "Late checkout, local gift or personalized attention.", customImages['mogador-marrakech-4']],
    ],
  },
  ar: {
    eyebrow: "إقامة بتوقيع خاص",
    title: "إقامة تُقرأ كسيناريو VIP.",
    body: "بدلاً من حجز عادي، اعرض رحلة عاطفية: وصول سلس، غرفة مختارة، طاولة محجوزة، لحظة استرخاء، وذكرى أخيرة.",
    cta: "اطلب إقامة مصممة لك",
    steps: [
      ["وصول خاص", "نقل وحقائب وترحيب مُحضّر قبل الدخول.", customImages['mogador-marrakech-1']],
      ["غرفة مختارة", "إطلالة وأجواء وفراش وتفاصيل حسب المناسبة.", customImages['mogador-marrakech-2']],
      ["طاولة وطقس", "عشاء توقيع أو سبا مغربي أو لحظة رومانسية.", customImages['mogador-marrakech-3']],
      ["امتياز أخير", "مغادرة متأخرة أو هدية محلية أو اهتمام شخصي.", customImages['mogador-marrakech-4']],
    ],
  },
};

const icons = [Car, MoonStars, ForkKnife, Waves];

export function VipItinerary() {
  const locale = useLocale() as keyof typeof content;
  const copy = content[locale] || content.fr;

  return (
    <section className="vip-itinerary">
      <div className="vip-itinerary-inner">
        <div className="vip-itinerary-copy text-center" data-cinema-reveal>
          <span className="block">{copy.eyebrow}</span>
          <h2 className="section-title">{copy.title}</h2>
          <p className="max-w-[64ch] mx-auto">{copy.body}</p>
          <Link href="/contact" className="btn-primary magnetic mt-6 inline-block">
            {copy.cta} <ArrowRight size={15} weight="bold" />
          </Link>
        </div>

        <div className="vip-itinerary-stack" data-depth-layer="28">
          {copy.steps.map(([title, body], index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={title}
                data-cinema-reveal
                whileHover={{ x: index % 2 === 0 ? 8 : -8, scale: 1.018 }}
                transition={{ type: "spring", stiffness: 130, damping: 18 }}
                className="vip-itinerary-card group"
              >
                <div className="vip-itinerary-index relative z-10">{String(index + 1).padStart(2, "0")}</div>
                <div className="vip-itinerary-icon relative z-10"><Icon size={22} weight="duotone" /></div>
                <div className="relative z-10">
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
