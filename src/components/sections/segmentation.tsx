"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback } from "react";
import { Users, Heart, Briefcase } from "@phosphor-icons/react";
import { CornerBrackets } from "@/components/ui/corner-brackets";
import { Hairline } from "@/components/ui/hairline";
import { Link, useRouter } from "@/lib/navigation";
import { customImages } from "@/lib/custom-images";
import { Container } from "@/components/ui/container";

const ease = [0.22, 1, 0.36, 1] as const;

const segments = [
  {
    key: "family",
    icon: Users,
    href: "/offers",
    accent: "#c8a87c",
    orb: "bg-amber-400/10",
    tag: "Famille · عائلة",
    image: customImages['grand-mogador-menara-4'],
  },
  {
    key: "couple",
    icon: Heart,
    href: "/offers",
    accent: "#c8a87c",
    orb: "bg-rose-400/10",
    tag: "Romance · رومانسية",
    image: customImages['mogador-palace-1'],
  },
  {
    key: "business",
    icon: Briefcase,
    href: "/mice",
    accent: "#c8a87c",
    orb: "bg-blue-400/10",
    tag: "Corporate · أعمال",
    image: customImages['mogador-palace-agdal'],
  },
];

function SegmentCard({ seg, index }: { seg: typeof segments[number]; index: number }) {
  const t = useTranslations("segmentation");
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") router.push(seg.href);
  }, [router, seg.href]);

  return (
    <Link href={seg.href}>
      <motion.div
        tabIndex={0}
        role="link"
        aria-label={t(`${seg.key}.title`) || seg.tag}
        onKeyDown={onKeyDown}
        initial={prefersReduced ? undefined : { opacity: 0, y: 30 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: index * 0.12, ease }}
        className="group relative min-h-[520px] p-10 md:p-12 h-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 hover:shadow-xl hover:shadow-accent/10 transition-shadow duration-700"
      >
        <div
          className="absolute inset-0 bg-cover bg-center contrast-105 saturate-110 transition-transform duration-[1400ms] group-hover:scale-110"
          style={{ backgroundImage: `url('${seg.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/[0.82] via-black/[0.36] to-black/[0.12]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.22),transparent_48%)]" />
        <div className="absolute inset-4 border border-white/[0.12] pointer-events-none" />
        <CornerBrackets
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          color="border-accent"
        />

        <div
          className={`absolute bottom-0 right-0 w-48 h-48 ${seg.orb} rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
        />

        <svg
          className="absolute top-0 right-0 w-32 h-32 text-white/[0.055] group-hover:text-primary/[0.12] transition-colors duration-700"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path d="M50 10 C22 10 10 32 10 55 L10 90 L90 90 L90 55 C90 32 78 10 50 10 Z" fill="currentColor" />
        </svg>

        <div className="relative z-10 perspective-800 h-full min-h-[390px]">
          <span className="block text-[0.5rem] uppercase tracking-[0.35em] text-white/[0.76] mb-6">{seg.tag}</span>

          <div className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
            <div className="absolute inset-0 backface-hidden flex flex-col">
              <div className="flex items-center justify-center w-12 h-12 border border-border mb-8 group-hover:border-primary transition-colors duration-700">
                <seg.icon size={20} weight="duotone" className="text-white/[0.84] group-hover:text-primary transition-colors duration-700" />
              </div>

              <h3 className="text-xl uppercase tracking-[0.15em] font-display text-white mb-4">{t(`${seg.key}.title`)}</h3>

              <p className="text-sm leading-[1.85] text-white/[0.78] mb-8 font-serif">{t(`${seg.key}.description`)}</p>

              <Hairline className="w-12 mb-6 group-hover:w-24 transition-all duration-700" />

              <span className="block text-[0.6rem] uppercase tracking-[0.3em] text-white/[0.82] group-hover:text-primary transition-colors duration-700">{t(`${seg.key}.cta`)}</span>
            </div>

            <div className="absolute inset-0 rotate-y-180 backface-hidden glass-dark p-6 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-white/80 mb-4">{t(`${seg.key}.description`)}</p>
                <span className="inline-flex items-center gap-2 px-3 py-2 bg-primary/10 text-primary rounded-md text-[0.7rem]">{t(`${seg.key}.cta`)}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function Segmentation() {
  const t = useTranslations("segmentation");

  return (
    <section className="home-segmentation-tight relative overflow-hidden bg-background pt-8 md:pt-10 pb-12 md:pb-16">
      <Container className="relative z-10">
        <div className="mb-8 md:mb-10 max-w-2xl mx-auto text-center">
          <span className="block text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground mb-4">
            {t("eyebrow") || "Expériences"}
          </span>
          <h2 className="font-display uppercase tracking-tight leading-[1.05] text-foreground text-4xl md:text-5xl lg:text-6xl section-title">
            {t("title")}
          </h2>
          <div className="mt-5 mb-6 h-px w-16 bg-accent mx-auto" />
          <p className="text-base leading-[1.75] text-muted-foreground max-w-[65ch] mx-auto">
            {t("subtitle")}
          </p>
        </div>
        <div className="presentation-grid grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {segments.map((seg, i) => (
            <SegmentCard key={seg.key} seg={seg} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
