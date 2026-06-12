"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SectionLayout } from "@/components/ui/section-layout";
import { CornerBrackets } from "@/components/ui/corner-brackets";
import { Hairline } from "@/components/ui/hairline";
import { Clock, ArrowRight, Sparkle, Fire } from "@phosphor-icons/react";
import { offers } from "@/lib/data";
import { Link } from "@/lib/navigation";
import { BookingLink } from "@/components/ui/booking-link";

const ease = [0.22, 1, 0.36, 1] as const;

export function OffersPreview() {
  const t = useTranslations("offers");

  return (
    <SectionLayout
      variant="muted"
      eyebrow={t("eyebrow") || "Exclusives"}
      heading={t("title")}
      body={t("subtitle")}
      data-animate="fade-up"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
        {offers.map((offer, i) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ rotateY: 6, rotateX: 4, translateY: -6, scale: 1.02 }}
            transition={{ duration: 1.1, delay: i * 0.12, ease }}
            className="offer-cinema-card group relative bg-primary p-10 md:p-12 flex flex-col h-full overflow-hidden"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-110"
              style={{ backgroundImage: `url('${offer.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/[0.88] via-primary/[0.58] to-black/20" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_12%,rgba(212,175,55,0.24),transparent_46%)]" />
            <CornerBrackets
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              color="border-accent"
            />

            {/* Accent bar for featured */}
            {i === 0 && (
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent-gold-light/50 to-transparent" />
            )}

            {/* Badge */}
            {i === 0 && (
              <div className="absolute top-5 right-5 z-10 flex items-center gap-1 text-[0.48rem] uppercase tracking-[0.25em] bg-black/[0.28] border border-white/[0.14] text-accent-gold-light px-2.5 py-1">
                <Fire size={8} weight="fill" />
                {t("popular") || "Populaire"}
              </div>
            )}

            {/* Urgency pulse for i === 1 */}
            {i === 1 && (
              <div className="absolute top-5 right-5 z-10 flex items-center gap-1.5 text-[0.48rem] uppercase tracking-[0.2em] text-white/[0.68]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-50" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                </span>
                {t("limited") || "Limité"}
              </div>
            )}

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-8">
                <span className="text-[2rem] font-display text-white/[0.22] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 data-animate="fade-left" className="text-lg uppercase tracking-[0.15em] font-display text-white mb-4 transition-colors duration-500" style={{ transform: 'translateZ(28px)' }}>
                {offer.title}
              </h3>

              <p data-animate="fade-up" className="text-sm leading-[1.85] text-white/[0.74] font-serif mb-8 flex-1 transition-colors duration-500" style={{ transform: 'translateZ(16px)' }}>
                {offer.description}
              </p>

              {offer.benefits && (
                <ul className="space-y-2 mb-8">
                  {offer.benefits.slice(0, 2).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-xs leading-relaxed text-white/[0.72] transition-colors duration-500">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex items-center gap-2 text-[0.55rem] uppercase tracking-[0.25em] text-white/[0.62] mb-6 transition-colors duration-500">
                <Clock size={12} />
                <span>
                  {t("valid_until")} {offer.validUntil}
                </span>
              </div>

              <Hairline className="w-12 mb-6" />

              <div>
                <span className="block mb-4 text-2xl font-display text-accent-gold-light transition-colors duration-500">
                  {offer.discount}
                </span>
                <BookingLink
                  label={`home_offer_${offer.id}`}
                  params={{ campaign: "home_offers", offer: offer.id, hotel: offer.hotel || undefined }}
                  className={i === 0
                    ? "btn-primary magnetic inline-flex h-10 w-full items-center justify-center gap-2 px-5 text-xs uppercase tracking-[0.12em]"
                    : "inline-flex h-10 w-full items-center justify-center gap-2 border border-white/[0.36] px-5 text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-foreground"}
                >
                  {t("cta")} <ArrowRight size={12} />
                </BookingLink>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.5, ease }}
        className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-px bg-background px-10 md:px-12 py-7 border-t border-border"
      >
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Sparkle size={14} weight="duotone" className="text-accent" />
          <span className="font-serif italic">
            {t("direct_advantage") || "Réservation directe : meilleur prix garanti"}
          </span>
        </div>
        <Link href="/offers">
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-foreground hover:text-primary transition-colors duration-500">
            {t("all_offers") || "Voir toutes les offres"} →
          </span>
        </Link>
      </motion.div>
    </SectionLayout>
  );
}
