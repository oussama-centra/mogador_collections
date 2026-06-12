"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, BellRinging, Bed, ForkKnife, Sparkle } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { customImages } from "@/lib/custom-images";

const content = {
  fr: {
    eyebrow: "Récit visuel premium",
    title: "De l'inspiration au séjour, tout doit sembler orchestré.",
    body: "Un site à 2000$ doit vendre avant même que le client lise : profondeur, lumière, confiance et désir de réservation directe.",
    cta: "Composer mon séjour",
    steps: [
      ["Entrée", "Une arrivée lumineuse avec preuves immédiates et visuels cinématiques.", customImages['mogador-marrakech-4']],
      ["Découverte", "Chambres, tables et expériences se révèlent par plans successifs.", customImages['mogador-marrakech-2']],
      ["Réservation", "Appels à l'action premium, offre directe, contact rapide et sentiment d'exclusivité.", customImages['mogador-marrakech-3']],
    ],
  },
  en: {
    eyebrow: "Premium scrollytelling",
    title: "From inspiration to stay, every moment feels orchestrated.",
    body: "A $2000 site must sell before the client reads: depth, light, trust and direct-booking desire.",
    cta: "Design my stay",
    steps: [
      ["Arrival", "A luminous entrance with instant proof and cinematic visuals.", customImages['mogador-marrakech-4']],
      ["Discovery", "Rooms, dining and experiences reveal through successive visual planes.", customImages['mogador-marrakech-2']],
      ["Conversion", "Premium CTAs, direct offer, quick contact and exclusivity.", customImages['mogador-marrakech-3']],
    ],
  },
  ar: {
    eyebrow: "سرد بصري فاخر",
    title: "من الإلهام إلى الإقامة، كل لحظة تبدو منسقة.",
    body: "الموقع الفاخر يجب أن يبيع قبل القراءة: عمق، ضوء، ثقة ورغبة في الحجز المباشر.",
    cta: "صمم إقامتي",
    steps: [
      ["الوصول", "مدخل مضيء مع إثباتات فورية ومرئيات سينمائية.", customImages['mogador-marrakech-4']],
      ["الاكتشاف", "الغرف والمطاعم والتجارب تظهر عبر طبقات متتالية.", customImages['mogador-marrakech-2']],
      ["التحويل", "دعوات حجز راقية وعرض مباشر وتواصل سريع وشعور بالخصوصية.", customImages['mogador-marrakech-3']],
    ],
  },
};

const icons = [BellRinging, Bed, ForkKnife];

export function SignatureJourney() {
  const locale = useLocale() as keyof typeof content;
  const copy = content[locale] || content.fr;

  return (
    <section className="relative py-10 md:py-14 overflow-hidden bg-background">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="mosaic-bg opacity-[0.035]" />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div data-cinema-reveal className="text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <span className="luxury-kicker">{copy.eyebrow}</span>
          <h2 className="scene-title mt-5 section-title">{copy.title}</h2>
          <p className="luxury-lead mt-7 max-w-2xl mx-auto">{copy.body}</p>
          <Link href="/contact" className="magnetic btn-primary hero-cta mt-10 inline-block">
            {copy.cta} <ArrowRight size={15} weight="bold" />
          </Link>
        </div>

          <div className="relative min-h-[400px] lg:min-h-[480px]" data-cinema-reveal>
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white via-[#fbf7ef] to-[#eee4d8] border border-accent/12 shadow-[0_40px_120px_rgba(15,27,45,0.08)]" />
            <div className="absolute inset-4 rounded-[1.6rem] border border-white" />
            <div className="absolute top-10 right-8 w-52 h-52 rounded-full bg-accent/10 blur-[80px]" data-parallax="45" />

            {copy.steps.map(([title, body, img], index) => {
              const Icon = icons[index] || Sparkle;
              return (
                <motion.article
                  key={title}
                  data-cinema-reveal
                  whileHover={{ scale: 1.025, x: index % 2 === 0 ? -6 : 6 }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  className={`story-plane story-plane-${index + 1}`}
                >
                  <div className="absolute inset-0 bg-cover bg-center rounded-2xl" style={{ backgroundImage: `url('${img}')` }} />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.88] via-primary/[0.56] to-black/30 rounded-2xl" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(212,175,55,0.24),transparent_46%)] rounded-2xl" />
                  <div className="luxury-icon shrink-0 relative z-10"><Icon size={20} weight="duotone" /></div>
                  <div className="relative z-10">
                    <span className="text-[0.55rem] uppercase tracking-[0.28em] text-accent-gold-light/[0.82]">
                      Phase {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-xl md:text-2xl font-display text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-[1.8] text-white/[0.76] font-serif">{body}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
    </section>
  );
}
