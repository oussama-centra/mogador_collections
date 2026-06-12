"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PaperPlaneTilt, MapPin, Phone, Envelope } from "@phosphor-icons/react";
import { Link } from "@/lib/navigation";
import { submitLead } from "@/lib/leads";
import { siteConfig } from "@/lib/site";

const linkGroups = [
  {
    titleKey: "quick_links",
    links: [
      { key: "home", href: "/" },
      { key: "experiences", href: "/experiences" },
      { key: "offers", href: "/offers" },
      { key: "mice", href: "/mice" },
      { key: "magazine", href: "/magazine" },
      { key: "contact", href: "/contact" },
    ],
  },
  {
    titleKey: "hotels_title",
    links: [
      { name: "Grand Mogador Aqua Resort", href: "/hotels/grand-mogador-aqua-resort" },
      { name: "Grand Mogador Sea View", href: "/hotels/grand-mogador-sea-view" },
      { name: "Grand Mogador Menara", href: "/hotels/grand-mogador-menara" },
      { name: "Grand Mogador Agdal", href: "/hotels/mogador-palace-agdal" },
      { name: "Mogador Menzah Appart Hotel", href: "/hotels/mogador-menzah" },
    ],
  },
];

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await submitLead({ type: "newsletter", locale, email });
      setSubscribed(true);
      setEmail("");
    } catch {
      setError(locale === "fr" ? "Inscription impossible pour le moment." : locale === "en" ? "Subscription is unavailable right now." : "التسجيل غير متاح حالياً.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative divine-shell text-foreground border-t border-accent/15 overflow-hidden" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="mosaic-bg opacity-[0.035]" />
      <div className="absolute -top-28 right-10 w-96 h-96 rounded-full bg-accent/12 blur-[120px]" />
      <Container className="relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-accent/15 mb-12 premium-grid-shell">
          <div className="premium-panel p-8 md:p-10">
            <span className="text-xl font-display tracking-[0.2em] text-accent block mb-5">MOGADOR</span>
            <p className="text-sm leading-[1.85] text-muted-foreground font-serif max-w-xs">{t("description")}</p>
          </div>

          {linkGroups.map((group) => (
            <div key={group.titleKey} className="premium-panel p-8 md:p-10">
              <h4 className="text-[0.55rem] uppercase tracking-[0.3em] text-accent-gold-dark/70 mb-6">{t(group.titleKey)}</h4>
              <ul className="space-y-3">
                {group.links.map((link: { key?: string; name?: string; href: string }) => (
                  <li key={link.key || link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-accent-gold-dark transition-colors duration-300">
                      {link.key ? t(link.key) : link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="premium-panel p-8 md:p-10">
            <h4 className="text-[0.55rem] uppercase tracking-[0.3em] text-accent-gold-dark/70 mb-6">{t("contact_title")}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={14} className="mt-0.5 shrink-0 text-accent" />
                <span>{t("address_detail")}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={14} className="shrink-0 text-accent" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Envelope size={14} className="shrink-0 text-accent" />
                <span>reservations@mogador-hotels.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-accent/15">
          <div className="w-full max-w-sm">
            <h4 className="text-[0.55rem] uppercase tracking-[0.3em] text-accent-gold-dark/70 mb-3">{t("newsletter")}</h4>
            {subscribed ? (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-accent">
                {t("newsletter_success")}
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("newsletter_placeholder")}
                  className="flex-1 h-11 px-4 text-sm bg-white/70 border border-accent/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 transition-colors duration-300"
                  required
                />
                <Button type="submit" size="sm" loading={submitting} className="bg-accent text-foreground hover:bg-accent-gold-light h-11 w-11 p-0">
                  <PaperPlaneTilt size={14} />
                </Button>
              </form>
            )}
            {error && <p className="mt-2 text-xs text-destructive" role="alert">{error}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
            <span>&copy; {new Date().getFullYear()} Mogador Hotels. {t("rights")}</span>
            <Link href="/contact" className="hover:text-accent transition-colors">{t("legal")}</Link>
            <Link href="/contact" className="hover:text-accent transition-colors">{t("privacy")}</Link>
            <a href={`mailto:${siteConfig.reservationsEmail}`} className="hover:text-accent transition-colors">{t("cookies")}</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
