import { siteConfig } from "@/lib/site";

export type LeadType = "contact" | "mice" | "newsletter";

export type LeadPayload = {
  type: LeadType;
  locale: string;
  name?: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  event?: string;
  guests?: string;
};

export async function submitLead(payload: LeadPayload) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "lead_submission_failed");
  }

  return response.json() as Promise<{ ok: true; delivered: boolean; fallbackEmail: string }>;
}

export function buildMailtoFallback(payload: LeadPayload) {
  const recipient = payload.type === "mice" ? siteConfig.miceEmail : siteConfig.reservationsEmail;
  const subject = encodeURIComponent(payload.subject || (payload.type === "mice" ? "Demande MICE" : "Demande depuis le site Mogador"));
  const body = encodeURIComponent([
    `Type: ${payload.type}`,
    `Langue: ${payload.locale}`,
    payload.name ? `Nom: ${payload.name}` : null,
    `Email: ${payload.email}`,
    payload.phone ? `Téléphone: ${payload.phone}` : null,
    payload.event ? `Événement: ${payload.event}` : null,
    payload.guests ? `Invités: ${payload.guests}` : null,
    payload.message ? `Message:\n${payload.message}` : null,
  ].filter(Boolean).join("\n"));

  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
