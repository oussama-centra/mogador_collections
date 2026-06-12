"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { Sparkle, ForkKnife, PersonSimpleSwim, Compass, ArrowRight } from "@phosphor-icons/react";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";

const experiences = [
  {
    key: "wellness",
    icon: Sparkle,
    gradient: "from-emerald-800/80 to-emerald-900/80",
    lightGradient: "from-emerald-500/10 to-emerald-500/5",
    dotColor: "#10b981",
    image: customImages['mogador-palace-1'],
  },
  {
    key: "gastronomy",
    icon: ForkKnife,
    gradient: "from-orange-800/80 to-amber-900/80",
    lightGradient: "from-orange-500/10 to-orange-500/5",
    dotColor: "#f97316",
    image: customImages['mogador-palace-3'],
  },
  {
    key: "leisure",
    icon: PersonSimpleSwim,
    gradient: "from-blue-800/80 to-indigo-900/80",
    lightGradient: "from-blue-500/10 to-blue-500/5",
    dotColor: "#3b82f6",
    image: customImages['grand-mogador-sea-view-4'],
  },
  {
    key: "local",
    icon: Compass,
    gradient: "from-amber-800/80 to-amber-900/80",
    lightGradient: "from-amber-500/10 to-amber-500/5",
    dotColor: "#f59e0b",
    image: customImages['mogador-marrakech'],
  },
];

const highlights: Record<string, string[]> = {
  wellness: ["experience.wellness_1", "experience.wellness_2", "experience.wellness_3"],
  gastronomy: ["experience.gastronomy_1", "experience.gastronomy_2", "experience.gastronomy_3"],
  leisure: ["experience.leisure_1", "experience.leisure_2", "experience.leisure_3"],
  local: ["experience.local_1", "experience.local_2", "experience.local_3"],
};

export default function ExperiencesPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Spa · Gastronomie · Culture · Mer" : locale === "en" ? "Spa · Dining · Culture · Sea" : "سبا · مطاعم · ثقافة · بحر"}
        title={t("experiences.title")}
        subtitle={t("experiences.subtitle")}
        image={customImages['mogador-palace-1']}
        ctaLabel={t("common.learn_more")}
        ctaHref="/experiences"
        compactTitle
      />

      {experiences.map((exp, i) => (
        <Section key={exp.key} variant={i % 2 === 1 ? "muted" : "default"}>
          <div
            className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}
          >
            <Reveal
              direction={i % 2 === 0 ? "left" : "right"}
              className={i % 2 === 1 ? "lg:order-2" : ""}
            >
              <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: `url('${exp.image}')` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.16),transparent_60%)]" />
                  <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <exp.icon size={64} weight="light" className="text-white/30" />
                </div>
              </div>
            </Reveal>
            <Reveal
              direction={i % 2 === 0 ? "right" : "left"}
              className={i % 2 === 1 ? "lg:order-1" : ""}
            >
              <div className="space-y-6">
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.lightGradient} text-primary`}
                >
                  <exp.icon size={32} weight="duotone" />
                </div>
                <h2 className="text-3xl md:text-4xl font-display tracking-tight">
                  {t(`experiences.${exp.key}.title`)}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t(`experiences.${exp.key}.description`)}
                </p>
                <ul className="space-y-3">
                  {highlights[exp.key].map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: exp.dotColor }}
                      />
                      {t(h)}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="group">
                  {t("common.learn_more")}
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Button>
              </div>
            </Reveal>
          </div>
        </Section>
      ))}
    </>
  );
}
