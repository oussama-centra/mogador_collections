"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Bed, Buildings, Users, PresentationChart } from "@phosphor-icons/react";
import { customImages } from "@/lib/custom-images";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { key: "hotels", icon: Buildings, value: 12, suffix: "", bg: customImages['mogador-marrakech-6'] },
  { key: "rooms", icon: Bed, value: 3000, suffix: "+", bg: customImages['mogador-marrakech-1'] },
  { key: "beds", icon: Users, value: 5000, suffix: "+", bg: customImages['mogador-marrakech-2'] },
  { key: "meeting_rooms", icon: PresentationChart, value: 70, suffix: "", bg: customImages['mogador-marrakech-3'] },
];

function AnimatedCounter({ end, suffix, duration = 2200 }: { end: number; suffix: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const handleInView = (inView: boolean) => {
    if (!inView || hasAnimated.current || !ref.current) return;
    hasAnimated.current = true;
    const el = ref.current;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.floor(eased * end)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => handleInView(true)}
      transition={{ duration: 0.6, ease }}
      className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-display tracking-tight tabular-nums"
    >
      0
    </motion.span>
  );
}


export function Stats() {
  const t = useTranslations();

  return (
    <section data-cinema-reveal className="relative py-10 md:py-14 overflow-hidden bright-proof">
      <div className="mosaic-bg opacity-[0.035]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/[0.11] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-blue/[0.08] rounded-full blur-[100px]" />

      <div className="absolute top-1/2 left-1/2 w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="absolute w-2 h-2 bg-accent rounded-full left-1/2 top-0" style={{ animation: 'orbit 18s linear infinite' }} />
          <div className="absolute w-1.5 h-1.5 bg-accent-gold-dark/60 rounded-full left-1/2 top-0" style={{ animation: 'orbit 24s linear infinite reverse' }} />
      </div>

      <Container className="relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-10">
          <span className="block text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground mb-4">{t("stats.eyebrow")}</span>
          <h2 className="font-display uppercase tracking-tight leading-[1.05] text-foreground text-3xl md:text-4xl lg:text-5xl section-title">{t("stats.title")}</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: i * 0.15, ease }}
              className="bright-proof-cell p-6 md:p-10 text-center luxury-card-glow relative overflow-hidden text-white"
            >
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${stat.bg}')` }} />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.86] via-primary/[0.55] to-black/30" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(212,175,55,0.24),transparent_44%)]" />
              <div className="flex items-center justify-center w-12 h-12 border border-white/20 bg-white/[0.12] mb-8 mx-auto relative z-10">
                <stat.icon size={18} weight="duotone" className="text-accent-gold-light" />
              </div>
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              <span className="relative z-10 block mt-3 text-[0.6rem] uppercase tracking-[0.3em] text-white/[0.72]">
                {t(`stats.${stat.key}`)}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
