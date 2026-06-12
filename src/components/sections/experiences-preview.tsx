"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SectionLayout } from "@/components/ui/section-layout";
import { Sparkle, ForkKnife, PersonSimpleSwim, Compass } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { customImages } from "@/lib/custom-images";

const ease = [0.22, 1, 0.36, 1] as const;

const items = [
  { key: "wellness", icon: Sparkle, color: "text-emerald-300", glow: "bg-emerald-500/10", image: customImages['mogador-palace-1'] },
  { key: "gastronomy", icon: ForkKnife, color: "text-orange-300", glow: "bg-orange-500/10", image: customImages['mogador-palace-3'] },
  { key: "leisure", icon: PersonSimpleSwim, color: "text-blue-300", glow: "bg-blue-500/10", image: customImages['grand-mogador-sea-view-4'] },
  { key: "local", icon: Compass, color: "text-amber-300", glow: "bg-amber-500/10", image: customImages['mogador-marrakech'] },
];

export function ExperiencesPreview() {
  const t = useTranslations("experiences");

  return (
    <SectionLayout
      className="home-experiences-preview"
      eyebrow={t("eyebrow") || "Curated"}
      heading={t("title")}
      body={t("subtitle")}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
        {items.map(({ key, icon: Icon, color, glow, image }, i) => (
          <Link key={key} href="/experiences">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: i * 0.1, ease }}
              className="group relative min-h-[280px] bg-primary p-8 md:p-10 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-110" style={{ backgroundImage: `url('${image}')` }} />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-black/[0.24]" />
              <div className={`absolute inset-0 ${glow} opacity-80 group-hover:opacity-100 transition-opacity duration-700`} />

              <div className="relative z-10 flex items-start gap-6">
                <div className={`flex items-center justify-center w-12 h-12 border border-white/[0.18] bg-white/10 shrink-0 group-hover:bg-white/[0.14] transition-colors duration-700`}>
                  <Icon size={20} weight="duotone" className={color} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-base uppercase tracking-[0.15em] font-display text-white">
                    {t(`${key}.title`)}
                  </h3>
                  <p className="text-sm leading-[1.85] text-white/[0.74] font-serif">
                    {t(`${key}.description`)}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-accent/30 via-accent/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          </Link>
        ))}
      </div>
    </SectionLayout>
  );
}
