"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@phosphor-icons/react";
import { BookingLink } from "@/components/ui/booking-link";

const ease = [0.22, 1, 0.36, 1] as const;

export function CTASection() {
  const t = useTranslations("home");

  return (
    <section className="relative py-14 md:py-20 overflow-hidden conversion-palace text-center">
      <div className="mosaic-bg opacity-[0.04]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] bg-accent/[0.14] rounded-full blur-[150px]" data-depth-layer="46" />
      <div className="absolute inset-3 conversion-palace-frame pointer-events-none" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
          className="max-w-3xl mx-auto"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="block text-[0.55rem] uppercase tracking-[0.4em] text-accent-gold-dark mb-8"
          >
            Mogador Experience
          </motion.span>

          <div className="overflow-hidden mb-6">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4, ease }}
              className="text-[clamp(2rem,5vw,4.5rem)] font-display uppercase tracking-tight leading-[1.05] text-foreground"
            >
              {t("cta_final_title")}
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7, ease }}
            className="text-base md:text-lg leading-[1.85] text-muted-foreground max-w-lg mx-auto mb-12 font-serif"
          >
            {t("cta_final_subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
          >
            <BookingLink label="home_final_cta" params={{ campaign: "home_final_cta" }} className="btn-primary hero-cta text-base px-12 py-4">
              {t("cta_final_button")} <ArrowRight size={15} weight="bold" className="ml-2" />
            </BookingLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
