export function trackEvent(eventName: string, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", eventName, params);
}

export function trackBookingClick(label: string) {
  trackEvent("booking_engine_click", {
    event_category: "conversion",
    event_label: label,
    value: 1,
  });
}
