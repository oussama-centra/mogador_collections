"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionLayout } from "@/components/ui/section-layout";
import { Star } from "@phosphor-icons/react";
import { testimonials } from "@/lib/data";
import { customImages } from "@/lib/custom-images";

const ease = [0.22, 1, 0.36, 1] as const;

export function Testimonials() {
  const t = useTranslations("testimonials");
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const item = testimonials[current];

  return (
    <SectionLayout
      variant="muted"
      eyebrow={t("eyebrow") || "Testimonials"}
      heading={t("title")}
      body={t("subtitle")}
    >
      <div className="max-w-3xl mx-auto relative">
        <div className="absolute inset-0 -m-6 rounded-3xl overflow-hidden" style={{ backgroundImage: `url('${customImages['mogador-marrakech-5']}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 -m-6 rounded-3xl bg-gradient-to-br from-primary/[0.88] via-primary/[0.64] to-black/[0.38]" />
        <div className="absolute inset-0 -m-6 rounded-3xl bg-[radial-gradient(circle_at_22%_12%,rgba(212,175,55,0.24),transparent_46%)]" />
        <div className="relative z-10 pt-4">
          <div className="w-full h-[1px] bg-white/[0.18] mb-10 overflow-hidden">
          <motion.div
            key={current}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 5, ease: "linear" }}
            className="h-full bg-accent/60 origin-left"
          />
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60, scale: 1.06 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -60, scale: 0.95 }}
            transition={{ duration: 0.7, ease }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-1 mb-8">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  weight={i < item.rating ? "fill" : "regular"}
                  className={i < item.rating ? "text-accent-gold-light" : "text-white/[0.24]"}
            />
          ))}
            </div>

            <blockquote className="text-lg md:text-2xl font-serif italic leading-[1.85] text-white/80 mb-10 max-w-2xl mx-auto">
              &ldquo;{item.text}&rdquo;
            </blockquote>

            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-10 border border-white/[0.22] flex items-center justify-center bg-white/[0.12]">
                <span className="text-xs font-display text-accent-gold-light">{item.name.charAt(0)}</span>
              </div>
              <div className="text-left">
                <cite className="not-italic block text-sm font-medium text-white">{item.name}</cite>
                <span className="block text-[0.6rem] uppercase tracking-[0.25em] text-white/[0.62]">{item.location}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-[2px] transition-all duration-700 ${
                i === current
                  ? "w-12 bg-accent"
                  : "w-6 bg-white/[0.22] hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        </div>
      </div>
    </SectionLayout>
  );
}
