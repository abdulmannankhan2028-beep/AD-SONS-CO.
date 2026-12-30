import { waLink } from "../contact";
import type { Lead } from "./types";

type SummaryInput = Pick<Lead, "name" | "area" | "service" | "problem_description" | "urgency"> &
  Partial<Pick<Lead, "phone" | "preferred_time">>;

export function leadSummary(lead: SummaryInput) {
  return [
    "AD Sons & Co. Service Request",
    `Name: ${lead.name}`,
    lead.phone ? `Phone: ${lead.phone}` : null,
    `Area: ${lead.area}`,
    `Service: ${lead.service}`,
    `Issue: ${lead.problem_description}`,
    `Urgency: ${lead.urgency}`,
    lead.preferred_time ? `Preferred time: ${lead.preferred_time}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function leadWhatsAppLink(summary: string) {
  return waLink(summary);
}
