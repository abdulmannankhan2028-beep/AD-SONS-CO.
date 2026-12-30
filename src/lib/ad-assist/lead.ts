import { z } from "zod";
import type { Lead, LeadPriority } from "./types";

const phone = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Enter a valid phone number")
  .regex(/^[+0-9][0-9\s\-()]{6,19}$/, "Enter a valid phone number");

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone,
  whatsapp: phone.optional().or(z.literal("")),
  area: z.string().trim().min(2).max(80),
  service: z.string().trim().min(2).max(120),
  problem_description: z.string().trim().min(3).max(1000),
  urgency: z.string().trim().min(2).max(40).default("Normal"),
  preferred_time: z.string().trim().max(120).optional().or(z.literal("")),
  additional_notes: z.string().trim().max(1000).optional().or(z.literal("")),
  source_page: z.string().trim().max(200).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;

const EMERGENCY = /emergenc|urgent|flood|burst|overflow|immediately|right now|major leak/i;
const HIGH_INTENT = /technician|quote|visit|appoint|book|today|tomorrow|send someone/i;

export function classifyLead(input: LeadInput): LeadPriority {
  const haystack = `${input.urgency} ${input.problem_description} ${input.service} ${input.additional_notes ?? ""}`;
  if (EMERGENCY.test(haystack)) return "Emergency";
  if (HIGH_INTENT.test(haystack)) return "High Intent";
  if (input.phone) return "Normal";
  return "Information Only";
}

/** Server-side sanitisation: strip control characters, cap lengths. */
export function sanitizeLead(input: LeadInput): Lead {
  const clean = (v?: string) =>
    (v ?? "")
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  return {
    name: clean(input.name),
    phone: clean(input.phone),
    whatsapp: clean(input.whatsapp) || clean(input.phone),
    area: clean(input.area),
    service: clean(input.service),
    problem_description: clean(input.problem_description),
    urgency: clean(input.urgency) || "Normal",
    preferred_time: clean(input.preferred_time) || undefined,
    additional_notes: clean(input.additional_notes) || undefined,
    source_page: clean(input.source_page) || undefined,
    created_at: new Date().toISOString(),
    priority: classifyLead(input),
  };
}
