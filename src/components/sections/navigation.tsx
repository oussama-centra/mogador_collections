"use client";

import { useState, useEffect, useRef } from "react";
import NextLink from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { usePathname } from "@/lib/navigation";
import { Globe, CaretDown } from "@phosphor-icons/react";
import { buildBookingUrl } from "@/lib/booking";
import { trackBookingClick } from "@/lib/analytics";

const navItems = [
  { key: "destinations", href: "/destinations" },
  { key: "hotels", href: "/hotels" },
  { key: "experiences", href: "/experiences" },
  { key: "offers", href: "/offers" },
  { key: "mice", href: "/mice" },
  { key: "loyalty", href: "/loyalty" },
  { key: "magazine", href: "/magazine" },
];

const languages = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "AR", name: "العربية" },
];

function normalizePathname(pathname: string) {
  const locale = languages.find((lang) => pathname === `/${lang.code}` || pathname.startsWith(`/${lang.code}/`));
  if (!locale) return pathname || "/";

  const normalized = pathname.slice(locale.code.length + 1);
  return normalized || "/";
}

function getLocalizedHref(href: string, locale: string) {
  const normalized = normalizePathname(href);
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function Navigation() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const normalizedPathname = normalizePathname(pathname);
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let frame: number | null = null;
    const updateScrolled = () => {
      frame = null;
      const nextScrolled = window.scrollY > 20;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };
    const handleScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setIsOpen(false); setLangOpen(false); }, [pathname]);

  const switchLanguage = (code: string) => {
    window.location.assign(getLocalizedHref(pathname, code));
    setLangOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return normalizedPathname === "/";
    return normalizedPathname.startsWith(href);
  };

  const navTextColor = scrolled
    ? "text-muted-foreground hover:text-foreground"
    : "text-foreground/70 hover:text-foreground";
  const bookingHref = buildBookingUrl({ locale, source: "navigation_book_button", campaign: "navigation" });

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-border/40 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NextLink href={getLocalizedHref("/", locale)} className="flex items-center gap-3 shrink-0">
            <div className="flex flex-col">
              <span className={cn(
                "text-[1.5rem] md:text-[1.8rem] font-display tracking-[0.18em] leading-none transition-colors duration-500",
                scrolled ? "text-foreground shimmer-text" : "text-foreground"
              )}>MOGADOR</span>
              <span className={cn(
                "hidden sm:block text-[0.42rem] uppercase tracking-[0.35em] mt-0.5 transition-colors duration-500",
                scrolled ? "text-muted-foreground/50" : "text-muted-foreground/60"
              )}>Hotels &amp; Resorts</span>
            </div>
          </NextLink>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center" dir={locale === "ar" ? "rtl" : "ltr"}>
            {navItems.map((item) => (
              <NextLink
                key={item.key}
                href={getLocalizedHref(item.href, locale)}
                className={cn(
                  "relative text-[0.58rem] uppercase tracking-[0.16em] transition-colors duration-300 py-2 px-2.5",
                  isActive(item.href) ? "text-primary" : navTextColor
                )}
              >
                {t(item.key)}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2.5 right-2.5 h-[1.5px] bg-primary"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </NextLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={cn(
                  "flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.16em] px-3 py-2.5 transition-colors duration-300",
                  navTextColor
                )}
                aria-label="Change language"
              >
                <Globe size={13} />
                {locale.toUpperCase()}
                <CaretDown
                  size={9}
                  className={cn("transition-transform duration-300", langOpen && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-1 w-36 bg-background/97 backdrop-blur-xl border border-border shadow-xl overflow-hidden z-50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => switchLanguage(lang.code)}
                        dir={lang.code === "ar" ? "rtl" : "ltr"}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-3 text-[0.6rem] uppercase tracking-[0.12em] transition-colors text-left",
                          locale === lang.code
                            ? "bg-primary/8 text-primary font-semibold"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <span className="font-bold w-5 shrink-0">{lang.label}</span>
                        <span className="normal-case tracking-normal font-serif text-xs opacity-80">
                          {lang.name}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Book button */}
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingClick("navigation_book_button")}
              className={cn(
                "ml-2 px-6 py-2.5 text-[0.58rem] uppercase tracking-[0.18em] transition-all duration-500 hero-cta",
                "bg-gradient-to-r from-[#c49a45] to-[#f5d38a] text-foreground shadow-lg"
              )}
            >
              {locale === "fr" ? "Réserver" : locale === "en" ? "Book Now" : "احجز"}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "lg:hidden flex items-center justify-center w-10 h-10 border transition-colors duration-300",
              scrolled
                ? "border-border hover:border-foreground"
                : "border-foreground/25 hover:border-foreground/60"
            )}
            aria-label="Toggle menu"
          >
            <div className="relative w-4 h-3">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                className="absolute left-0 top-0 w-full h-[1.5px] bg-foreground transition-colors"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] bg-foreground transition-colors"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                className="absolute left-0 bottom-0 w-full h-[1.5px] bg-foreground transition-colors"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-border/25 bg-white/97 backdrop-blur-xl"
          >
            <nav className="px-8 py-12" dir={locale === "ar" ? "rtl" : "ltr"}>
              <div className="space-y-0 mb-8">
                {navItems.map((item) => (
                  <NextLink
                    key={item.key}
                    href={getLocalizedHref(item.href, locale)}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block py-3.5 text-[0.65rem] uppercase tracking-[0.2em] border-b border-border/20 transition-colors duration-200",
                      isActive(item.href)
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {t(item.key)}
                  </NextLink>
                ))}
              </div>

              {/* Language row in mobile */}
              <div className="flex items-center gap-2 mb-6">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => switchLanguage(lang.code)}
                    className={cn(
                      "px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.2em] border transition-colors duration-200",
                      locale === lang.code
                        ? "border-primary text-primary"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    )}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackBookingClick("mobile_navigation_book_button");
                  setIsOpen(false);
                }}
                className="block px-6 py-3.5 text-[0.62rem] uppercase tracking-[0.2em] bg-foreground text-background text-center hover:bg-primary transition-colors duration-500"
              >
                {locale === "fr"
                  ? "Réserver maintenant"
                  : locale === "en"
                  ? "Book Now"
                  : "احجز الآن"}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
