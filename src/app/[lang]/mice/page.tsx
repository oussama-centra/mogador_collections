"use client";

import { useTranslations, useLocale } from "next-intl";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Input, Textarea } from "@/components/ui/input";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import {
  Presentation,
  Users,
  CalendarCheck,
 Sparkle,
  Buildings,
  Handshake,
  Star,
  PaperPlaneTilt,
} from "@phosphor-icons/react";
import { useState } from "react";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";
import { buildMailtoFallback, submitLead } from "@/lib/leads";

const spaces = [
  { name: "Salle Atlas", capacity: "300", size: "250m²", icon: Buildings },
  { name: "Salon Médina", capacity: "80", size: "120m²", icon: Users },
  { name: "Terrasse Panorama", capacity: "150", size: "200m²", icon: Sparkle },
];

const eventTypes = [
  { key: "seminars", icon: Presentation },
  { key: "conferences", icon: Users },
  { key: "galas", icon: Sparkle },
  { key: "weddings", icon: Heart },
];

export default function MICEPage() {
  const t = useTranslations();
  const locale = useLocale();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const payload = {
      type: "mice" as const,
      locale,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: "Demande MICE Mogador",
      event: formData.event,
      guests: formData.guests,
      message: formData.message,
    };

    try {
      const result = await submitLead(payload);
      if (!result.delivered) {
        window.location.href = buildMailtoFallback(payload);
      }
      setSubmitted(true);
    } catch {
      setError(locale === "fr" ? "Impossible d'envoyer la demande. Réessayez ou contactez-nous par email." : locale === "en" ? "Unable to send the request. Please try again or contact us by email." : "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى أو التواصل عبر البريد الإلكتروني.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "MICE · Congrès · Événements privés" : locale === "en" ? "MICE · Congress · Private events" : "فعاليات · مؤتمرات · مناسبات خاصة"}
        title={t("mice.title")}
        subtitle={t("mice.description")}
        image={customImages['mogador-palace-agdal']}
        ctaLabel={t("mice.contact_title")}
        ctaHref="/contact"
      />

      <Section title={t("mice.spaces")} variant="muted">
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {spaces.map((space) => (
            <StaggerItem key={space.name}>
              <div className="group relative rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <space.icon size={28} weight="duotone" />
                </div>
                <h3 className="text-xl font-display mb-4">{space.name}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("mice.capacity")}</span>
                    <span className="font-medium">{space.capacity} {locale === "fr" ? "personnes" : locale === "en" ? "people" : "شخص"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{locale === "fr" ? "Surface" : locale === "en" ? "Surface" : "المساحة"}</span>
                    <span className="font-medium">{space.size}</span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section title={t("mice.events")}>
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {eventTypes.map((evt) => (
            <StaggerItem key={evt.key}>
              <div className="group flex flex-col items-center text-center p-8 rounded-2xl border border-border bg-card transition-all duration-500 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 text-primary mb-5 group-hover:scale-110 transition-transform duration-300">
                  <evt.icon size={32} weight="duotone" />
                </div>
                <h3 className="text-lg font-display mb-2">
                  {t(`mice.${evt.key}`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {locale === "fr"
                    ? `Organisation ${evt.key === "seminars" ? "de séminaires" : evt.key === "conferences" ? "de conférences" : evt.key === "galas" ? "de galas" : "de mariages"} sur mesure`
                    : locale === "en"
                    ? `Tailored ${evt.key} organization`
                    : `تنظيم ${evt.key === "seminars" ? "الندوات" : evt.key === "conferences" ? "المؤتمرات" : evt.key === "galas" ? "حفلات العشاء" : "حفلات الزفاف"} حسب الطلب`}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <section className="py-14 md:py-20 bg-muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <Reveal direction="left">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-display tracking-tight">
                  {t("mice.contact_title")}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t("mice.contact_description")}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {[
                    { icon: Handshake, label: locale === "fr" ? "Devis sous 24h" : locale === "en" ? "Quote in 24h" : "عرض سعر خلال 24 ساعة" },
                    { icon: Star, label: locale === "fr" ? "Service dédié" : locale === "en" ? "Dedicated service" : "خدمة مخصصة" },
                    { icon: CalendarCheck, label: locale === "fr" ? "Organisation complète" : locale === "en" ? "Full organization" : "تنظيم كامل" },
                    { icon: Users, label: locale === "fr" ? "Jusqu'à 300 personnes" : locale === "en" ? "Up to 300 people" : "حتى 300 شخص" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border"
                    >
                      <item.icon size={20} weight="duotone" className="text-primary shrink-0" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="right">
              {submitted ? (
                <div className="space-y-4 p-8 rounded-3xl bg-card border border-border shadow-lg" aria-live="polite">
                  <h3 className="text-2xl font-display">
                    {locale === "fr" ? "Demande envoyée" : locale === "en" ? "Request sent" : "تم إرسال الطلب"}
                  </h3>
                  <p className="text-muted-foreground">
                    {locale === "fr" ? "Notre équipe événements vous répondra sous 24h." : locale === "en" ? "Our events team will reply within 24 hours." : "سيرد فريق الفعاليات خلال 24 ساعة."}
                  </p>
                </div>
              ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 p-8 rounded-3xl bg-card border border-border shadow-lg"
              >
                <Input
                  id="name"
                  label={t("mice.form_name")}
                  placeholder={t("mice.form_name")}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  id="email"
                  label={t("mice.form_email")}
                  type="email"
                  placeholder={t("mice.form_email")}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <Input
                  id="phone"
                  label={t("mice.form_phone")}
                  type="tel"
                  placeholder={t("mice.form_phone")}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <Input
                  id="event"
                  label={t("mice.form_event")}
                  placeholder={t("mice.form_placeholder_event")}
                  value={formData.event}
                  onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                  required
                />
                <Input
                  id="guests"
                  label={t("mice.form_guests")}
                  placeholder={t("mice.form_placeholder_guests")}
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  required
                />
                <Textarea
                  id="message"
                  label={t("mice.form_message")}
                  placeholder={t("mice.form_message")}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
                {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                <Button type="submit" loading={submitting} className="w-full bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20">
                  <PaperPlaneTilt size={16} className="mr-2" />
                  {t("mice.form_submit")}
                </Button>
              </form>
              )}
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function Heart({ size, weight, className }: { size?: number; weight?: string; className?: string }) {
  return (
    <svg width={size || 24} height={size || 24} viewBox="0 0 256 256" className={className} fill="currentColor">
      <path d="M128,216S28,160,28,92A52,52,0,0,1,128,72h0A52,52,0,0,1,228,92C228,160,128,216,128,216Z" opacity={weight === "duotone" ? 0.2 : 1} />
    </svg>
  );
}
