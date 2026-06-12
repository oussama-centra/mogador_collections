"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import {
  Star,
  Crown,
  Diamond,
  Gift,
  ArrowRight,
  CurrencyCircleDollar,
  Bell,
  Clock,
} from "@phosphor-icons/react";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";

const tiers = [
  {
    key: "bronze",
    icon: Star,
    gradient: "from-amber-600/20 to-amber-700/10",
    border: "border-amber-600/30",
    textColor: "text-amber-600",
    points: "0 - 9,999",
  },
  {
    key: "silver",
    icon: Crown,
    gradient: "from-slate-400/20 to-slate-500/10",
    border: "border-slate-400/30",
    textColor: "text-slate-400",
    points: "10,000 - 49,999",
  },
  {
    key: "gold",
    icon: Diamond,
    gradient: "from-amber-400/20 to-yellow-500/10",
    border: "border-amber-400/30",
    textColor: "text-amber-400",
    points: "50,000+",
  },
];

const benefits = [
  { icon: Gift, key: "benefit_1" },
    { icon: CurrencyCircleDollar, key: "benefit_2" },
  { icon: Bell, key: "benefit_3" },
  { icon: Clock, key: "benefit_4" },
];

export default function LoyaltyPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Mogador Privilège · Récompenses · Accès VIP" : locale === "en" ? "Mogador Privilege · Rewards · VIP access" : "امتياز موغادور · مكافآت · دخول VIP"}
        title={t("loyalty.title")}
        subtitle={t("loyalty.description")}
        image={customImages['mogador-palace-5']}
        ctaLabel={t("loyalty.cta")}
        ctaHref="/contact"
        compactTitle
      />

      <Section>
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <StaggerItem key={tier.key}>
              <div
                className={`group relative rounded-3xl border ${tier.border} bg-card p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1`}
              >
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${tier.gradient} opacity-50`} />
                <div className="relative z-10">
                  <div
                    className={`flex items-center justify-center w-16 h-16 rounded-2xl ${tier.textColor} bg-gradient-to-br ${tier.gradient} mb-6 group-hover:scale-110 transition-transform duration-500`}
                  >
                    <tier.icon size={32} weight="duotone" />
                  </div>
                  <h2 className="text-2xl font-display mb-2">
                    {t(`loyalty.tiers.${tier.key}.name`)}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t(`loyalty.tiers.${tier.key}.description`)}
                  </p>
                  <div className="text-xs text-muted-foreground mb-6">
                    <span className="font-medium text-foreground">{tier.points}</span>
                    {" "}{locale === "fr" ? "points" : locale === "en" ? "points" : "نقطة"}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`loyalty.tiers.${tier.key}.benefits`)}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section variant="muted">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-display tracking-tight mb-4">
              {locale === "fr"
                ? "Avantages exclusifs"
                : locale === "en"
                ? "Exclusive benefits"
                : "مزايا حصرية"}
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              {locale === "fr"
                ? "Chaque séjour vous rapproche d'avantages toujours plus prestigieux."
                : locale === "en"
                ? "Each stay brings you closer to ever more prestigious benefits."
                : "كل إقامة تقربك من مزايا أكثر تميزًا."}
            </p>
          </div>
        </Reveal>
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <StaggerItem key={benefit.key}>
              <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-4">
                  <benefit.icon size={28} weight="duotone" />
                </div>
                <p className="text-sm font-medium">{t(`loyalty.${benefit.key}`)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <section className="relative py-16 md:py-22 overflow-hidden bg-foreground">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/50 rounded-full blur-[120px]" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl font-display text-background tracking-tight mb-6"
          >
            {t("loyalty.cta")}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              className="bg-primary text-white hover:bg-primary-dark shadow-xl shadow-primary/25"
            >
              <Gift size={18} className="mr-2" />
              {t("loyalty.cta")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-background border-background/30 hover:bg-background hover:text-foreground"
            >
              {t("loyalty.login")}
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
