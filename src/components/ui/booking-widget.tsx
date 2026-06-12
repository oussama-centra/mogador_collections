"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { CalendarBlank, CaretLeft, CaretRight, MapPin, Users, ArrowRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { buildBookingUrl } from "@/lib/booking";
import { trackBookingClick } from "@/lib/analytics";
import { hotels } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

interface BookingWidgetProps {
  className?: string;
  variant?: "hero" | "standalone";
  sticky?: boolean;
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDate(date: Date | null, locale: string) {
  if (!date) return "-- / -- / ----";
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : locale === "en" ? "en-GB" : "fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function LuxuryDatePicker({
  label,
  value,
  minDate,
  locale,
  isHero,
  onChange,
}: {
  label: string;
  value: Date | null;
  minDate: Date;
  locale: string;
  isHero: boolean;
  onChange: (date: Date) => void;
}) {
  const [open, setOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => value ?? minDate);
  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const firstDay = (monthStart.getDay() + 6) % 7;
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, index) => index - firstDay + 1);
  const formatterLocale = locale === "ar" ? "ar-MA" : locale === "en" ? "en-GB" : "fr-FR";
  const monthLabel = new Intl.DateTimeFormat(formatterLocale, { month: "long", year: "numeric" }).format(monthStart);
  const weekDays = locale === "en"
    ? ["M", "T", "W", "T", "F", "S", "S"]
    : locale === "ar"
    ? ["ن", "ث", "ر", "خ", "ج", "س", "ح"]
    : ["L", "M", "M", "J", "V", "S", "D"];

  return (
    <div className={cn("booking-date-field relative", open ? "is-open" : "")}>
      <label className={cn(
        "block text-[0.52rem] uppercase tracking-[0.3em] mb-1.5 font-medium",
        isHero ? "text-primary/80" : "text-primary"
      )}>
        <CalendarBlank size={9} className="inline mr-1" />
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "booking-date-trigger group/date",
          isHero ? "text-background" : "text-foreground"
        )}
      >
        <span>{formatDate(value, locale)}</span>
        <CalendarBlank size={15} weight="duotone" className="opacity-70 group-hover/date:opacity-100" />
      </button>

      {open && (
        <div className="booking-calendar-popover">
          <div className="booking-calendar-head">
            <button
              type="button"
              onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
              aria-label="Previous month"
            >
              <CaretLeft size={14} />
            </button>
            <strong>{monthLabel}</strong>
            <button
              type="button"
              onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
              aria-label="Next month"
            >
              <CaretRight size={14} />
            </button>
          </div>
          <div className="booking-calendar-weekdays">
            {weekDays.map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
          </div>
          <div className="booking-calendar-grid">
            {cells.map((day, index) => {
              if (day < 1) return <span key={`blank-${index}`} />;
              const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day);
              const disabled = startOfDay(date) < startOfDay(minDate);
              const selected = value ? startOfDay(date).getTime() === startOfDay(value).getTime() : false;
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  disabled={disabled}
                  className={selected ? "selected" : ""}
                  onClick={() => {
                    onChange(date);
                    setOpen(false);
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function BookingWidget({ className, variant = "hero", sticky = false }: BookingWidgetProps) {
  const locale = useLocale();
  const [hotel, setHotel] = useState("");
  const [checkin, setCheckin] = useState<Date | null>(null);
  const [checkout, setCheckout] = useState<Date | null>(null);
  const [guests, setGuests] = useState("2");

  const labels = {
    fr: {
      destination: "Hôtel",
      checkin: "Arrivée",
      checkout: "Départ",
      guests: "Voyageurs",
      cta: "Vérifier les disponibilités",
      placeholder_dest: "Choisir un hôtel",
      placeholder_guests: "Nombre de voyageurs",
      marrakech: "Marrakech",
      tanger: "Tanger",
      any: "Tous les hôtels",
    },
    en: {
      destination: "Hotel",
      checkin: "Check-in",
      checkout: "Check-out",
      guests: "Guests",
      cta: "Check Availability",
      placeholder_dest: "Choose a hotel",
      placeholder_guests: "Number of guests",
      marrakech: "Marrakech",
      tanger: "Tanger",
      any: "All hotels",
    },
    ar: {
      destination: "الفندق",
      checkin: "الوصول",
      checkout: "المغادرة",
      guests: "الضيوف",
      cta: "تحقق من التوفر",
      placeholder_dest: "اختر فندقاً",
      placeholder_guests: "عدد الضيوف",
      marrakech: "مراكش",
      tanger: "طنجة",
      any: "جميع الفنادق",
    },
  };

  const l = labels[locale as keyof typeof labels] ?? labels.fr;

  const isHero = variant === "hero";

  const selectBase = cn(
    "booking-select",
    isHero
      ? "text-background [&>option]:bg-stone-900 [&>option]:text-white"
      : "text-foreground [&>option]:bg-background [&>option]:text-foreground"
  );

  const labelBase = cn(
    "block text-[0.52rem] uppercase tracking-[0.3em] mb-1.5 font-medium",
    isHero ? "text-primary/70" : "text-primary"
  );

  const today = startOfDay(new Date());
  const checkoutMin = checkin ? new Date(checkin.getFullYear(), checkin.getMonth(), checkin.getDate() + 1) : today;
  const bookingUrl = buildBookingUrl({
    locale,
    hotel: hotel || undefined,
    checkin,
    checkout,
    guests,
    source: isHero ? "hero_booking_widget" : "booking_widget",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 3.8, ease }}
      className={cn(
        "booking-luxury-shell relative",
        sticky && isHero ? "sticky bottom-6 z-30 mt-4" : "",
        sticky && !isHero ? "sticky top-20 self-start z-40" : "",
        isHero ? "booking-luxury-hero" : "booking-luxury-standalone",
        className
      )}
    >
      <div className="booking-luxury-glow" />
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-primary/80 to-transparent" />

      <div className="relative p-4 md:p-5 lg:p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.35fr_1fr_1fr_0.78fr_auto] gap-3 lg:gap-4 items-end">
          {/* Destination */}
          <div className="col-span-2 md:col-span-1">
            <label className={labelBase}>
              <MapPin size={9} className="inline mr-1" />
              {l.destination}
            </label>
            <div className="booking-field-line">
              <select
                value={hotel}
                onChange={(e) => setHotel(e.target.value)}
                className={selectBase}
              >
                <option value="">{l.any}</option>
                {hotels.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name} · {item.location}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <LuxuryDatePicker label={l.checkin} value={checkin} minDate={today} locale={locale} isHero={isHero} onChange={(date) => {
            setCheckin(date);
            if (checkout && startOfDay(checkout) <= startOfDay(date)) {
              setCheckout(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1));
            }
          }} />

          <LuxuryDatePicker label={l.checkout} value={checkout} minDate={checkoutMin} locale={locale} isHero={isHero} onChange={setCheckout} />

          {/* Guests */}
          <div>
            <label className={labelBase}>
              <Users size={9} className="inline mr-1" />
              {l.guests}
            </label>
            <div className="booking-field-line">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={selectBase}
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {locale === "ar" ? "ضيف" : locale === "en" ? (n === 1 ? "Guest" : "Guests") : n === 1 ? "Voyageur" : "Voyageurs"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* CTA */}
          <motion.a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackBookingClick(isHero ? "hero_booking_widget" : "booking_widget")}
            whileHover={{ rotateY: 6, translateY: -3, boxShadow: '0 18px 40px rgba(11,37,69,0.28)' }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            style={{
              background: 'linear-gradient(90deg, var(--color-accent) 0%, color-mix(in srgb, var(--color-primary) 20%, var(--color-accent) 80%))',
              transformStyle: 'preserve-3d'
            }}
            className={cn(
              "col-span-2 md:col-span-4 lg:col-span-1 flex items-center justify-center gap-2",
              "booking-luxury-cta px-6 py-3.5 text-[0.6rem] uppercase tracking-[0.2em] font-semibold transition-all duration-500 cursor-pointer",
              "text-white"
            )}
          >
            <span style={{ transform: 'translateZ(20px)' }}>{l.cta}</span>
            <ArrowRight size={12} weight="bold" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
