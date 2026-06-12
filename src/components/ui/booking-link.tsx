"use client";

import type { ReactNode } from "react";
import { useLocale } from "next-intl";
import { buildBookingUrl, type BookingParams } from "@/lib/booking";
import { trackBookingClick } from "@/lib/analytics";

type BookingLinkProps = {
  children: ReactNode;
  className?: string;
  params?: BookingParams;
  label: string;
};

export function BookingLink({ children, className, params, label }: BookingLinkProps) {
  const locale = useLocale();
  const href = buildBookingUrl({ locale, source: label, ...params });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackBookingClick(label)}
    >
      {children}
    </a>
  );
}
