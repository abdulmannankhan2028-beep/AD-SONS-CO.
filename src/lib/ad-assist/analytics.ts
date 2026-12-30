export type AnalyticsEvent =
  | "ai_assistant_opened"
  | "ai_assistant_started"
  | "service_selected"
  | "lead_form_started"
  | "lead_form_submitted"
  | "whatsapp_clicked"
  | "book_service_clicked"
  | "emergency_request"
  | "service_area_selected";

type Payload = Record<string, string | number | boolean | undefined>;

/**
 * Modular analytics sink. Swap the implementation here to plug in any provider;
 * no personal data should ever be passed in.
 */
export function track(event: AnalyticsEvent, payload: Payload = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...payload });
}
