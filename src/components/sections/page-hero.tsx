"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkle } from "@phosphor-icons/react";
import { useLocale } from "next-intl";
import { Link } from "@/lib/navigation";
import { buildBookingUrl, type BookingParams } from "@/lib/booking";
import { trackBookingClick } from "@/lib/analytics";

const ease = [0.22, 1, 0.36, 1] as const;

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
  bookingParams?: BookingParams;
  compactTitle?: boolean;
}

function splitEyebrow(eyebrow: string) {
  return eyebrow.split(/[·•|]/).map((item) => item.trim()).filter(Boolean);
}

function getHeroMetric(eyebrow: string, locale: string) {
  const starMatch = eyebrow.match(/([1-5])\s*(?:étoiles|stars|نجوم)/i);
  const lower = eyebrow.toLowerCase();

  if (starMatch) return `${starMatch[1]}★`;
  if (lower.includes("direct") || eyebrow.includes("مباشر")) return locale === "ar" ? "مباشر" : "Direct";
  if (lower.includes("mice") || lower.includes("congress") || eyebrow.includes("فعاليات")) return "MICE";
  if (lower.includes("spa") || eyebrow.includes("سبا")) return locale === "ar" ? "سبا" : "Spa";
  if (lower.includes("vip") || eyebrow.includes("امتياز")) return "VIP";

  return locale === "ar" ? "موغادور" : "Mogador";
}

export function PageHero({ eyebrow, title, subtitle, image, ctaLabel, ctaHref = "/hotels", bookingParams, compactTitle }: PageHeroProps) {
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const resolvedCtaHref = bookingParams
    ? buildBookingUrl({ locale, source: `${title}_page_hero`, ...bookingParams })
    : ctaHref;
  const isExternal = /^https?:\/\//.test(resolvedCtaHref);
  const chips = splitEyebrow(eyebrow);
  const heroMetric = getHeroMetric(eyebrow, locale);
  const heroDescriptor = chips[0] || (locale === "fr" ? "Collection officielle" : locale === "en" ? "Official collection" : "المجموعة الرسمية");
  const heroScene = chips.length > 1 ? chips.slice(1).join(" · ") : subtitle;
  const copy = {
    metric: locale === "fr" ? "Signature" : locale === "en" ? "Signature" : "البصمة",
    scene: locale === "fr" ? "Scène" : locale === "en" ? "Scene" : "المشهد",
    promise: locale === "fr" ? "Expérience officielle Mogador" : locale === "en" ? "Official Mogador experience" : "تجربة موغادور الرسمية",
    frame: locale === "fr" ? "Chapitre" : locale === "en" ? "Chapter" : "الفصل",
    scroll: locale === "fr" ? "Défiler" : locale === "en" ? "Scroll" : "مرر",
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--mouse-x", String(x));
      el.style.setProperty("--mouse-y", String(y));
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    return () => el.removeEventListener("mousemove", handleMove);
  }, [reduceMotion]);

  return (
    <section
      ref={containerRef}
      data-animate="stagger-children"
      className="page-cinematic-hero home-cinematic-hero film-grain relative min-h-[92dvh] overflow-hidden bg-[#070e1a] text-white"
    >
      <motion.img
        src={image}
        alt={`${title} hero`}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="home-cinematic-bg page-cinematic-bg absolute inset-0 h-full w-full object-cover"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.08 }}
        animate={{ opacity: 1, scale: reduceMotion ? 1 : 1.02 }}
        transition={{ duration: reduceMotion ? 0.01 : 1.2, ease }}
      />

      <div className="home-cinematic-grade page-cinematic-grade absolute inset-0 z-[1]" />
      <div className="home-cinematic-projector absolute inset-0 z-[2]" />
      <div className="home-cinematic-grid absolute inset-0 z-[3]" />
      <div className="noise-overlay z-[4]" />

      <div className="relative z-10 mx-auto grid min-h-[92dvh] w-full max-w-[1500px] grid-cols-1 items-center gap-8 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[minmax(0,0.98fr)_minmax(360px,0.62fr)] lg:px-12 lg:pt-28 xl:gap-14">
        <div className="home-cinematic-copy page-cinematic-copy max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.75, ease }}
          >
            <p className="page-cinematic-eyebrow mb-5 inline-flex max-w-3xl items-center gap-3 text-[0.62rem] uppercase tracking-[0.34em] text-accent-gold-light/90">
              <Sparkle size={14} weight="duotone" />
              {eyebrow}
            </p>
            <h1 className={`home-cinematic-title page-cinematic-title ${compactTitle ? "page-cinematic-title-compact" : ""} font-display tracking-[-0.055em] text-white`}>
              {title}
            </h1>
            <p className="page-cinematic-subtitle mt-7 max-w-2xl text-base leading-8 text-white/72 md:text-lg md:leading-9">
              {subtitle}
            </p>

            <div
              className="home-cinematic-intel page-cinematic-intel mt-7 grid w-full max-w-2xl grid-cols-1 gap-3 rounded-[1.75rem] border border-accent-gold-light/35 p-3 sm:grid-cols-[minmax(8rem,0.55fr)_minmax(0,1fr)]"
              role="group"
              aria-label={`${title} ${copy.promise}`}
            >
              <div className="home-cinematic-intel-stat flex min-h-24 flex-col justify-center rounded-[1.25rem] border border-white/10 p-4">
                <span>{copy.metric}</span>
                <strong className="block">{heroMetric}</strong>
                <span>{heroDescriptor}</span>
              </div>
              <div className="home-cinematic-intel-copy min-w-0 rounded-[1.25rem] border border-white/10 p-4">
                <span>{copy.scene}</span>
                <strong className="block">{heroScene}</strong>
                <p>{copy.promise}</p>
                {chips.length > 0 && (
                  <div className="home-cinematic-intel-chips mt-4 flex flex-wrap gap-2">
                    {chips.slice(0, 4).map((item) => (
                      <span key={item} className="inline-flex min-h-8 items-center rounded-full px-3 py-1 text-[0.62rem] uppercase leading-snug">
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {ctaLabel && (
            <motion.div
              data-animate="fade-up"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.6, delay: 0.45, ease }}
              className="mt-9 flex items-start"
            >
              {isExternal ? (
                <a
                  href={resolvedCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary home-cinematic-primary page-cinematic-primary magnetic h-14 px-8 text-sm"
                  onClick={() => trackBookingClick(`${title}_page_hero`)}
                >
                  {ctaLabel} <ArrowRight size={15} weight="bold" />
                </a>
              ) : (
                <Link href={resolvedCtaHref} className="btn-primary home-cinematic-primary page-cinematic-primary magnetic h-14 px-8 text-sm">
                  {ctaLabel} <ArrowRight size={15} weight="bold" />
                </Link>
              )}
            </motion.div>
          )}
        </div>

        <div className="home-cinematic-poster-wrap page-cinematic-poster-wrap hidden lg:block">
          <motion.div
            className="home-cinematic-poster page-cinematic-poster"
            initial={{ opacity: 0, y: 34, rotateX: 7, rotateY: -8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.9, delay: 0.12, ease }}
          >
            <div
              className="home-cinematic-poster-image"
              role="img"
              aria-label={`${title} preview`}
              style={{ backgroundImage: `url('${image}')` }}
            />
            <div className="home-cinematic-poster-shade" />
            <div className="home-cinematic-stat">
              <strong>{heroMetric}</strong>
              <span>{heroDescriptor}</span>
            </div>
            <div className="home-cinematic-frame-label">
              <span>{copy.frame}</span>
              <span>{chips[0] || title}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="page-cinematic-scroll absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2.5"
      >
        <span className="text-[0.48rem] uppercase tracking-[0.45em] text-white/42">
          {copy.scroll}
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-accent-gold-light/70 to-transparent" />
      </motion.div>
    </section>
  );
}
