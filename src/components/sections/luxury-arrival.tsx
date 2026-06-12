"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { CalendarCheck, Crown, Sparkle, ShieldCheck } from "@phosphor-icons/react";
import { customImages } from "@/lib/custom-images";

const copy = {
  fr: {
    eyebrow: "L'expérience Mogador",
    title: "Un parcours pensé comme une arrivée royale.",
    body: "Chaque interaction doit donner envie de réserver : inspiration immédiate, preuves de luxe, parcours fluide et appels à l'action visibles sans jamais casser l'élégance.",
    cards: [
      ["Découverte immersive", "Images, profondeur, rythme cinématique et détails révélés comme un voyage privé."],
      ["Réservation sans friction", "Des CTA premium placés au bon moment, avec la promesse de meilleur prix direct."],
      ["Service signature", "Conciergerie, gastronomie, spa et chambres présentés comme des privilèges."],
    ],
  },
  en: {
    eyebrow: "The Mogador Experience",
    title: "A journey designed like a royal arrival.",
    body: "Every interaction is built to convert: instant inspiration, luxury proof, frictionless flow, and visible calls to action without losing elegance.",
    cards: [
      ["Immersive discovery", "Images, depth, cinematic rhythm and details revealed like a private journey."],
      ["Frictionless booking", "Premium CTAs placed at the right moments, with the direct best-rate promise."],
      ["Signature service", "Concierge, dining, spa and rooms presented as privileges."],
    ],
  },
  ar: {
    eyebrow: "تجربة موكادور",
    title: "رحلة مصممة كاستقبال ملكي.",
    body: "كل تفاعل مصمم ليقود إلى الحجز: إلهام فوري، إثبات للفخامة، مسار سلس، ودعوات واضحة دون فقدان الأناقة.",
    cards: [
      ["اكتشاف غامر", "صور وعمق وإيقاع سينمائي وتفاصيل تظهر كرحلة خاصة."],
      ["حجز بلا تعقيد", "دعوات حجز راقية في اللحظة المناسبة مع وعد أفضل سعر مباشر."],
      ["خدمة توقيع", "كونسيرج ومطاعم وسبا وغرف تقدم كامتيازات."],
    ],
  },
};

const icons = [Crown, CalendarCheck, ShieldCheck];
const cardImages = [customImages['mogador-marrakech-4'], customImages['grand-mogador-menara-1'], customImages['mogador-palace-4']];

export function LuxuryArrival() {
  const locale = useLocale() as keyof typeof copy;
  const content = copy[locale] || copy.fr;

  return (
    <section className="relative luxury-section divine-shell pt-9 pb-10 md:pt-10 md:pb-14 overflow-hidden">
      <div className="cinema-aura cinema-aura-gold" data-parallax="55" />
      <div className="cinema-aura cinema-aura-blue" data-parallax="35" />
      <div className="mosaic-bg opacity-[0.05]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div data-cinema-reveal className="text-center max-w-4xl mx-auto mb-8 md:mb-10">
          <span className="luxury-kicker">{content.eyebrow}</span>
          <h2 className="scene-title mt-5 section-title">{content.title}</h2>
          <p className="luxury-lead mt-7 max-w-2xl mx-auto">{content.body}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-accent/15 premium-grid-shell">
          {content.cards.map(([title, body], index) => {
            const Icon = icons[index] || Sparkle;
            return (
              <motion.article
                key={title}
                data-cinema-reveal
                whileHover={{ y: -8, rotateX: 3, rotateY: index === 1 ? 0 : index === 0 ? -3 : 3 }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className="premium-panel premium-image-card group min-h-[250px] p-7 md:p-8 overflow-hidden"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-110" style={{ backgroundImage: `url('${cardImages[index]}')` }} />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.88] via-primary/[0.56] to-black/[0.28]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(212,175,55,0.26),transparent_46%)]" />
                <div className="luxury-icon relative z-10 mb-8">
                  <Icon size={22} weight="duotone" />
                </div>
                <span className="relative z-10 text-[0.58rem] uppercase tracking-[0.32em] text-accent-gold-light/[0.82]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="relative z-10 mt-5 text-2xl font-display tracking-tight text-white">{title}</h3>
                <p className="relative z-10 mt-4 text-sm leading-[1.9] text-white/[0.76] font-serif">{body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
