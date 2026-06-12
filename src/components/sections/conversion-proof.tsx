"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, ClockCountdown, Crown, ShieldCheck } from "@phosphor-icons/react";
import { customImages } from "@/lib/custom-images";
import { BookingLink } from "@/components/ui/booking-link";

const content = {
  fr: {
    eyebrow: "Pourquoi réserver ici",
    title: "La différence qui transforme une visite en réservation.",
    body: "Un hôtel de luxe ne vend pas une chambre. Il vend le sentiment d'être attendu, reconnu et guidé avant même l'arrivée.",
    cta: "Réserver avec avantages",
    items: [
      ["Meilleur tarif direct", "Avantages exclusifs indisponibles sur les plateformes.", customImages['mogador-palace-1']],
      ["Réponse concierge rapide", "Une demande claire, une réponse humaine, un séjour ajusté.", customImages['mogador-palace-3']],
      ["Arrivée préparée", "Préférences, chambres, transferts et surprises anticipés.", customImages['grand-mogador-menara-1']],
      ["Expérience VIP", "Surclassements, attentions et parcours privilégiés selon disponibilité.", customImages['mogador-marrakech-4']],
    ],
  },
  en: {
    eyebrow: "Why book here",
    title: "The difference that turns a visit into a reservation.",
    body: "A luxury hotel does not sell a room. It sells the feeling of being expected, recognized and guided before arrival.",
    cta: "Book with benefits",
    items: [
      ["Best direct rate", "Exclusive benefits unavailable on booking platforms.", customImages['mogador-palace-1']],
      ["Fast concierge response", "A clear request, a human answer, a stay shaped around you.", customImages['mogador-palace-3']],
      ["Prepared arrival", "Preferences, rooms, transfers and surprises anticipated.", customImages['grand-mogador-menara-1']],
      ["VIP experience", "Upgrades, attentions and privileged journey based on availability.", customImages['mogador-marrakech-4']],
    ],
  },
  ar: {
    eyebrow: "لماذا الحجز المباشر",
    title: "الفارق الذي يحول الزائر إلى ضيف.",
    body: "الفندق الفاخر لا يبيع غرفة فقط. إنه يبيع شعور الانتظار والاهتمام والتوجيه قبل الوصول.",
    cta: "احجز مع الامتيازات",
    items: [
      ["أفضل سعر مباشر", "امتيازات حصرية غير متاحة على منصات الحجز.", customImages['mogador-palace-1']],
      ["رد كونسيرج سريع", "طلب واضح، رد بشري، وإقامة مصممة لك.", customImages['mogador-palace-3']],
      ["وصول مُحضّر", "تفضيلات وغرف وتنقلات ومفاجآت يتم ترتيبها مسبقاً.", customImages['grand-mogador-menara-1']],
      ["تجربة VIP", "ترقيات واهتمامات ومسار مميز حسب التوفر.", customImages['mogador-marrakech-4']],
    ],
  },
};

const icons = [ShieldCheck, ClockCountdown, CheckCircle, Crown];

export function ConversionProof() {
  const locale = useLocale() as keyof typeof content;
  const copy = content[locale] || content.fr;

  return (
    <section className="conversion-proof">
      <div className="conversion-proof-orb" data-depth-layer="52" />
      <div className="conversion-proof-inner">
        <div className="conversion-proof-header text-center" data-cinema-reveal>
          <span className="block text-center">{copy.eyebrow}</span>
          <h2 className="section-title">{copy.title}</h2>
          <p className="text-center max-w-[62ch] mx-auto">{copy.body}</p>
          <BookingLink label="conversion_proof_cta" params={{ campaign: "direct_booking_benefits" }} className="btn-primary magnetic mt-6 inline-block">
            {copy.cta} <ArrowRight size={15} weight="bold" />
          </BookingLink>
        </div>

        <div className="conversion-proof-grid">
          {copy.items.map(([title, body, img], index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={title}
                data-cinema-reveal
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className="conversion-proof-card group"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-110" style={{ backgroundImage: `url('${img}')` }} />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.88] via-primary/[0.58] to-black/[0.32]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_14%,rgba(212,175,55,0.24),transparent_48%)]" />
                <div className="conversion-proof-icon relative z-10"><Icon size={22} weight="duotone" /></div>
                <h3 className="relative z-10">{title}</h3>
                <p className="relative z-10">{body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
