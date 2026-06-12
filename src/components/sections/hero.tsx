"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { BookingWidget } from "@/components/ui/booking-widget";
import { MagneticWrap } from "@/components/fx/magnetic-button";
import { customImages } from "@/lib/custom-images";
import { ArrowRight, Pause, Play } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { BookingLink } from "@/components/ui/booking-link";

const ease = [0.22, 1, 0.36, 1] as const;

const slides = [
  {
    key: "menara",
    hotelSlug: "grand-mogador-menara",
  },
  {
    key: "tanger",
    hotelSlug: "grand-mogador-sea-view",
  },
  {
    key: "agdal",
    hotelSlug: "mogador-palace-agdal",
  },
] as const;

const proofKeys = ["one", "two", "three"] as const;

const heroImages = [customImages["hero-0"], customImages["hero-1"], customImages["hero-2"]];

export function Hero() {
  const t = useTranslations("hero");
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const interval = window.setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 7000);
    return () => window.clearInterval(interval);
  }, [paused, reduceMotion]);

  useEffect(() => {
    const indexes = [current, (current + 1) % slides.length, (current - 1 + slides.length) % slides.length];
    indexes.forEach((index) => {
      const img = new Image();
      img.src = heroImages[index];
    });
  }, [current]);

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

  const slide = slides[current];
  const slideCopy = {
    city: t(`slides.${slide.key}.city`),
    hotel: t(`slides.${slide.key}.hotel`),
    tagline: t(`slides.${slide.key}.tagline`),
    promise: t(`slides.${slide.key}.promise`),
    scene: t(`slides.${slide.key}.scene`),
    stat: t(`slides.${slide.key}.stat`),
    statLabel: t(`slides.${slide.key}.statLabel`),
    proof: proofKeys.map((key) => t(`slides.${slide.key}.proof.${key}`)),
  };
  const heroImage = heroImages[current];

  return (
    <section ref={containerRef} className="home-cinematic-hero film-grain relative min-h-[100dvh] overflow-hidden bg-[#070e1a] text-white">
      <AnimatePresence mode="sync">
        <motion.img
          key={heroImage}
          src={heroImage}
          alt={t("image_alt", { city: slideCopy.city })}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="home-cinematic-bg absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: reduceMotion ? 1 : 1.02 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: reduceMotion ? 0.01 : 1.35, ease }}
        />
      </AnimatePresence>

      <div className="home-cinematic-grade absolute inset-0 z-[1]" />
      <div className="home-cinematic-projector absolute inset-0 z-[2]" />
      <div className="home-cinematic-grid absolute inset-0 z-[3]" />
      <div className="noise-overlay z-[4]" />

      <div className="relative z-10 mx-auto grid min-h-[100dvh] w-full max-w-[1500px] grid-cols-1 items-center gap-8 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,0.72fr)] lg:px-12 lg:pt-24 xl:gap-14">
        <div className="home-cinematic-copy max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.key}
              initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
              transition={{ duration: reduceMotion ? 0.01 : 0.75, ease }}
            >
              <p className="mb-5 max-w-xl text-[0.66rem] uppercase tracking-[0.38em] text-accent-gold-light/90">
                {slideCopy.tagline}
              </p>
              <h1 className="home-cinematic-title font-display tracking-[-0.045em] text-white">
                {slideCopy.hotel}
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/72 md:text-lg md:leading-9">
                {slideCopy.promise}
              </p>
              <div
                className="home-cinematic-intel mt-6 grid w-full max-w-2xl grid-cols-1 gap-3 rounded-[1.75rem] border border-accent-gold-light/35 p-3 sm:grid-cols-[minmax(8rem,0.55fr)_minmax(0,1fr)]"
                role="group"
                aria-label={t("info.aria", { hotel: slideCopy.hotel })}
              >
                <div className="home-cinematic-intel-stat flex min-h-24 flex-col justify-center rounded-[1.25rem] border border-white/10 p-4">
                  <span>{t("info.metric_label")}</span>
                  <strong className="block">{slideCopy.stat}</strong>
                  <span>{slideCopy.statLabel}</span>
                </div>
                <div className="home-cinematic-intel-copy min-w-0 rounded-[1.25rem] border border-white/10 p-4">
                  <span>{t("info.scene_label")}</span>
                  <strong className="block">{slideCopy.scene}</strong>
                  <p>{t("info.highlight", { city: slideCopy.city })}</p>
                  <div className="home-cinematic-intel-chips mt-4 flex flex-wrap gap-2">
                    {slideCopy.proof.map((item) => (
                      <span key={item} className="inline-flex min-h-8 items-center rounded-full px-3 py-1 text-[0.62rem] uppercase leading-snug">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65, ease }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticWrap strength={0.16} radius={150}>
              <BookingLink label="home_hero_primary" params={{ campaign: "home_hero", hotel: slide.hotelSlug }}>
                <span className="btn-primary home-cinematic-primary h-14 px-7 text-sm" data-cursor-label="Book">
                  {t("cta")} <ArrowRight size={15} weight="bold" />
                </span>
              </BookingLink>
            </MagneticWrap>
            <Link href="/hotels" className="magnetic">
              <Button
                size="lg"
                variant="ghost"
                data-cursor-label="Explore"
                className="home-cinematic-secondary h-14 px-7 text-white/80 hover:text-white"
              >
                {t("cta_explore")}
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="home-cinematic-poster-wrap hidden lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slide.key}-poster`}
              className="home-cinematic-poster"
              initial={{ opacity: 0, y: 34, rotateX: 7, rotateY: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
              exit={{ opacity: 0, y: -24, rotateX: -4, rotateY: 8 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.9, ease }}
            >
              <div
                className="home-cinematic-poster-image"
                role="img"
                aria-label={t("preview_alt", { hotel: slideCopy.hotel })}
                style={{ backgroundImage: `url('${heroImage}')` }}
              />
              <div className="home-cinematic-poster-shade" />
              <div className="home-cinematic-stat">
                <strong>{slideCopy.stat}</strong>
                <span>{slideCopy.statLabel}</span>
              </div>
              <div className="home-cinematic-frame-label">
                <span>{String(current + 1).padStart(2, "0")}</span>
                <span>{slideCopy.city}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          data-animate="fade-up"
          className="relative z-20 lg:col-span-2"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.75, delay: 0.95, ease }}
        >
          <BookingWidget variant="hero" sticky />
        </motion.div>
      </div>

      <div className="home-cinematic-controls absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl">
        {slides.map((item, index) => (
          <button
            key={item.hotelSlug}
            type="button"
            onClick={() => setCurrent(index)}
            className={index === current ? "active" : ""}
            aria-label={t("controls.show", { hotel: t(`slides.${item.key}.hotel`) })}
          />
        ))}
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="home-cinematic-pause"
          aria-label={paused ? t("controls.play") : t("controls.pause")}
        >
          {paused ? <Play size={12} weight="fill" /> : <Pause size={12} weight="fill" />}
        </button>
      </div>
    </section>
  );
}
