import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";

type LeadRequest = {
  type?: "contact" | "mice" | "newsletter";
  locale?: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  event?: string;
  guests?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let payload: LeadRequest;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (!payload.type || !["contact", "mice", "newsletter"].includes(payload.type)) {
    return NextResponse.json({ error: "invalid_lead_type" }, { status: 400 });
  }

  if (!payload.email || !isValidEmail(payload.email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  if (payload.type !== "newsletter" && (!payload.name || !payload.message)) {
    return NextResponse.json({ error: "missing_required_fields" }, { status: 400 });
  }

  const fallbackEmail = payload.type === "mice" ? siteConfig.miceEmail : siteConfig.reservationsEmail;
  const webhook = process.env.LEADS_WEBHOOK_URL;

  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        fallbackEmail,
        source: "mogador-website",
        receivedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "webhook_delivery_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true, fallbackEmail });
  }

  return NextResponse.json({ ok: true, delivered: false, fallbackEmail }, { status: 202 });
}
