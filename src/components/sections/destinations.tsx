"use client";

import { useTranslations } from "next-intl";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { SectionLayout } from "@/components/ui/section-layout";
import { ArrowRight, MapPin } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { hotels } from "@/lib/data";
import { customImages } from "@/lib/custom-images";

const ease = [0.22, 1, 0.36, 1] as const;

const destinationConfigs = [
  {
    key: "marrakech",
    gradient: "from-amber-950 via-amber-900 to-stone-900",
    orb: "bg-amber-500/20",
    accent: "border-amber-500/25",
    tagline: "Ochre City · مدينة حمراء",
    image: customImages['hero-0'],
  },
  {
    key: "tanger",
    gradient: "from-blue-950 via-blue-900 to-slate-900",
    orb: "bg-blue-500/20",
    accent: "border-blue-500/25",
    tagline: "Mediterranean Pearl · لؤلؤة المتوسط",
    image: customImages['hero-1'],
  },
  {
    key: "agadir",
    gradient: "from-cyan-950 via-teal-900 to-slate-950",
    orb: "bg-cyan-500/20",
    accent: "border-cyan-500/25",
    tagline: "Atlantic Shore · ساحل الأطلسي",
    image: customImages['mogador-al-madina'],
  },
];

const destinationLocations: Record<string, string> = {
  marrakech: "Marrakech",
  tanger: "Tanger",
  agadir: "Agadir",
};

const destinations = destinationConfigs.map((config) => ({
  ...config,
  hotels: hotels.filter((h) => h.location === destinationLocations[config.key]).length,
}));

function DestinationCard({
  dest,
  index,
}: {
  dest: (typeof destinations)[0];
  index: number;
}) {
  const t = useTranslations("destinations");
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useTransform(y, [0, 1], [6, -6]);
  const rotateY = useTransform(x, [0, 1], [-6, 6]);
  const glareX = useTransform(x, [0, 1], [0, 100]);
  const glareY = useTransform(y, [0, 1], [0, 100]);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };
  const handleLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 1.03 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, delay: index * 0.2, ease }}
      style={{ perspective: 1000 }}
    >
      <Link href="/destinations">
        <motion.div
          onMouseMove={handleMouse}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          whileHover={{ scale: 1.035, boxShadow: '0 40px 90px rgba(2,6,23,0.45)', z: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className="destination-cinema-card group relative h-[420px] md:h-[560px] overflow-hidden cursor-pointer border border-white/[0.05]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center contrast-105 saturate-110 transition-transform duration-[1400ms] group-hover:scale-110"
            style={{ backgroundImage: `url('${dest.image}')` }}
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${dest.gradient} opacity-[0.62] mix-blend-multiply`} />

          {/* Moroccan pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%23ffffff'%3E%3Cpolygon points='20,2 23,9 30,9 25,14 27,21 20,17 13,21 15,14 10,9 17,9'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Ambient orb */}
          <div
            className={`absolute top-1/3 right-1/4 w-64 h-64 ${dest.orb} rounded-full blur-[80px] opacity-60`}
          />

          {/* Bottom veil */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/[0.82] via-black/[0.22] to-black/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_22%,rgba(212,175,55,0.20),transparent_52%)]" />

          {/* Glare */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.055), transparent 45%)`,
            }}
          />

          {/* Inner border */}
          <div className="absolute inset-3 border border-white/[0.05] pointer-events-none" />

          {/* Gold accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Content */}
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
            {/* Top: hotel count */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-[0.52rem] uppercase tracking-[0.35em] text-background/50 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] px-3 py-1.5">
                <MapPin size={9} weight="fill" className="text-accent-gold-light" />
                {dest.hotels} {t(`${dest.key}.hotels`)}
              </div>
            </div>

            {/* Bottom: info */}
            <div>
              <span className="block text-[0.52rem] uppercase tracking-[0.4em] text-accent-gold-light/[0.78] mb-4">
                {dest.tagline}
              </span>
              <h3 data-animate="fade-left" className="text-4xl md:text-6xl font-display uppercase tracking-tight text-white mb-3 leading-[1.04]" style={{ transform: 'translateZ(36px)' }}>
                {t(`${dest.key}.title`)}
              </h3>
              <p data-animate="fade-up" className="text-sm leading-[1.9] text-white/[0.74] max-w-sm mb-7 font-serif" style={{ transform: 'translateZ(20px)' }}>
                {t(`${dest.key}.description`)}
              </p>
              <motion.span
                className="inline-flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.3em] text-white/[0.76] group-hover:text-accent-gold-light transition-colors duration-500"
              >
                {t(`${dest.key}.cta`)}
                <ArrowRight
                  size={11}
                  weight="bold"
                  className="group-hover:translate-x-1 transition-transform duration-500"
                />
              </motion.span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export function Destinations() {
  const t = useTranslations("destinations");

  return (
    <SectionLayout
      variant="muted"
      eyebrow={t("eyebrow") || "Destinations"}
      heading={t("title")}
      body={t("subtitle")}
      data-animate="fade-up"
    >
      <div className="presentation-grid grid grid-cols-1 lg:grid-cols-3 gap-px bg-border">
        {destinations.map((dest, i) => (
          <DestinationCard key={dest.key} dest={dest} index={i} />
        ))}
      </div>
    </SectionLayout>
  );
}
