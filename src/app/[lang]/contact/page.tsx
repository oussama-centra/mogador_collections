"use client";

import { useTranslations, useLocale } from "next-intl";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Reveal } from "@/components/motion/reveal";
import {
  MapPin,
  Phone,
  Envelope,
  PaperPlaneTilt,
  InstagramLogo,
  FacebookLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { useState } from "react";
import { customImages } from "@/lib/custom-images";
import { PageHero } from "@/components/sections/page-hero";
import { buildMailtoFallback, submitLead } from "@/lib/leads";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  { icon: InstagramLogo, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: FacebookLogo, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: LinkedinLogo, href: siteConfig.social.linkedin, label: "LinkedIn" },
];

export default function ContactPage() {
  const t = useTranslations();
  const locale = useLocale();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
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
      type: "contact" as const,
      locale,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject || "Demande depuis le site Mogador",
      message: formData.message,
    };

    try {
      const result = await submitLead(payload);
      if (!result.delivered) {
        window.location.href = buildMailtoFallback(payload);
      }
      setSubmitted(true);
    } catch {
      setError(locale === "fr" ? "Impossible d'envoyer le message. Réessayez ou contactez-nous par email." : locale === "en" ? "Unable to send the message. Please try again or contact us by email." : "تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى أو التواصل عبر البريد الإلكتروني.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow={locale === "fr" ? "Conciergerie · Réservations · Demandes privées" : locale === "en" ? "Concierge · Reservations · Private requests" : "كونسيرج · حجوزات · طلبات خاصة"}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        image={customImages['grand-mogador-menara-1']}
        ctaLabel={t("contact.form_submit")}
        ctaHref="/contact"
      />

      <section className="py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <Reveal direction="left">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-12">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <PaperPlaneTilt size={36} weight="duotone" />
                  </div>
                  <h2 className="text-2xl font-display mb-3">
                    {locale === "fr"
                      ? "Message envoyé !"
                      : locale === "en"
                      ? "Message sent!"
                      : "تم إرسال الرسالة!"}
                  </h2>
                  <p className="text-muted-foreground">
                    {locale === "fr"
                      ? "Nous vous répondrons dans les plus brefs délais."
                      : locale === "en"
                      ? "We will get back to you as soon as possible."
                      : "سنتواصل معك في أقرب وقت ممكن."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-2xl md:text-3xl font-display tracking-tight mb-6">
                    {t("contact.form_title")}
                  </h2>
                  <Input
                    id="name"
                    label={t("contact.form_name")}
                    placeholder={t("contact.form_name")}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input
                    id="email"
                    label={t("contact.form_email")}
                    type="email"
                    placeholder={t("contact.form_email")}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                  <Input
                    id="phone"
                    label={t("contact.form_phone")}
                    type="tel"
                    placeholder={t("contact.form_phone")}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <Input
                    id="subject"
                    label={t("contact.form_subject")}
                    placeholder={t("contact.form_subject")}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                  <Textarea
                    id="message"
                    label={t("contact.form_message")}
                    placeholder={t("contact.form_message")}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                  {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                  <Button
                    type="submit"
                    loading={submitting}
                    className="w-full bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20"
                  >
                    <PaperPlaneTilt size={16} className="mr-2" />
                    {t("contact.form_submit")}
                  </Button>
                </form>
              )}
            </Reveal>

            <Reveal direction="right">
              <div className="space-y-8 lg:pt-14">
                <div>
                  <h2 className="text-2xl md:text-3xl font-display tracking-tight mb-6">
                    {t("contact.info_title")}
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary shrink-0">
                      <MapPin size={22} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">{t("contact.address")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("contact.address_detail")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary shrink-0">
                      <Phone size={22} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">{t("contact.phone")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("contact.phone_detail")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary shrink-0">
                      <Envelope size={22} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">{t("contact.email")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("contact.email_detail")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <h3 className="font-medium mb-4">{t("contact.social")}</h3>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-11 h-11 rounded-xl bg-muted text-muted-foreground hover:bg-primary hover:text-white transition-all duration-300"
                        aria-label={social.label}
                      >
                        <social.icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
