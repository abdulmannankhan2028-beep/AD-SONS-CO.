import { useState } from "react";
import { Button } from "@/components/ui/button";
import { leadSchema } from "@/lib/ad-assist/lead";
import { leadSummary, leadWhatsAppLink } from "@/lib/ad-assist/whatsapp";
import { track } from "@/lib/ad-assist/analytics";
import { serviceNames } from "@/data/business";
import type { Lead } from "@/lib/ad-assist/types";

type Values = {
  name: string;
  phone: string;
  whatsapp: string;
  area: string;
  service: string;
  problem_description: string;
  preferred_time: string;
  additional_notes: string;
  urgency: string;
};

const empty: Values = {
  name: "",
  phone: "",
  whatsapp: "",
  area: "",
  service: "",
  problem_description: "",
  preferred_time: "",
  additional_notes: "",
  urgency: "",
};

const field =
  "w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/30";

const ADAssistLeadForm = ({
  defaults,
  urgency,
  onSubmitted,
}: {
  defaults?: Partial<Values>;
  urgency: string;
  onSubmitted: (lead: Lead) => void;
}) => {
  const [values, setValues] = useState<Values>({
    ...empty,
    urgency: urgency === "Emergency" ? "Emergency" : "",
    ...defaults,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "saving" | "error" | "failed">("idle");

  const set =
    (key: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse({
      ...values,
      urgency: values.urgency || urgency,
      source_page: window.location.pathname,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[issue.path.join(".")] = issue.message;
      setErrors(next);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("saving");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; lead?: Lead };
      if (!res.ok || !data.ok || !data.lead) throw new Error("send_failed");
      track("lead_form_submitted", { urgency: parsed.data.urgency });
      onSubmitted(data.lead);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Service request
      </p>

      <div className="grid grid-cols-2 gap-3">
        <label className="col-span-2 block text-xs font-semibold text-ink">
          Full name
          <input
            className={field}
            value={values.name}
            onChange={set("name")}
            autoComplete="name"
            required
          />
          {errors["name"] && (
            <span className="mt-1 block text-[11px] font-normal text-destructive">
              {errors["name"]}
            </span>
          )}
        </label>

        <label className="block text-xs font-semibold text-ink">
          Phone number
          <input
            className={field}
            value={values.phone}
            onChange={set("phone")}
            inputMode="tel"
            autoComplete="tel"
            required
          />
          {errors["phone"] && (
            <span className="mt-1 block text-[11px] font-normal text-destructive">
              {errors["phone"]}
            </span>
          )}
        </label>

        <label className="block text-xs font-semibold text-ink">
          WhatsApp <span className="font-normal text-muted-foreground">(if different)</span>
          <input
            className={field}
            value={values.whatsapp}
            onChange={set("whatsapp")}
            inputMode="tel"
          />
          {errors["whatsapp"] && (
            <span className="mt-1 block text-[11px] font-normal text-destructive">
              {errors["whatsapp"]}
            </span>
          )}
        </label>

        <label className="block text-xs font-semibold text-ink">
          Area
          <input
            className={field}
            value={values.area}
            onChange={set("area")}
            placeholder="DHA Lahore"
            required
          />
          {errors["area"] && (
            <span className="mt-1 block text-[11px] font-normal text-destructive">
              {errors["area"]}
            </span>
          )}
        </label>

        <label className="block text-xs font-semibold text-ink">
          Service (Plumbing / Electrical / Mechanical)
          <select className={field} value={values.service} onChange={set("service")} required>
            <option value="">Select a service</option>
            {serviceNames.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors["service"] && (
            <span className="mt-1 block text-[11px] font-normal text-destructive">
              {errors["service"]}
            </span>
          )}
        </label>

        <label className="col-span-2 block text-xs font-semibold text-ink">
          Describe the problem
          <textarea
            className={`${field} min-h-20 resize-y`}
            value={values.problem_description}
            onChange={set("problem_description")}
            required
          />
          {errors["problem_description"] && (
            <span className="mt-1 block text-[11px] font-normal text-destructive">
              {errors["problem_description"]}
            </span>
          )}
        </label>

        <label className="block text-xs font-semibold text-ink">
          Urgency
          <select className={field} value={values.urgency || urgency} onChange={set("urgency")}>
            {["Emergency", "Today", "This week", "Flexible", "Normal"].map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-semibold text-ink">
          Preferred time
          <input
            className={field}
            value={values.preferred_time}
            onChange={set("preferred_time")}
            placeholder="Today evening"
          />
        </label>

        <label className="col-span-2 block text-xs font-semibold text-ink">
          Additional details
          <textarea
            className={`${field} min-h-16 resize-y`}
            value={values.additional_notes}
            onChange={set("additional_notes")}
          />
        </label>
      </div>

      {status === "error" && (
        <p className="text-[12px] text-destructive">
          Your details are still here — please check the highlighted fields and try again.
        </p>
      )}

      {status === "failed" && (
        <p className="text-[12px] text-destructive">
          Sorry, your request could not be sent right now. Please continue on WhatsApp or call us.
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="gold" size="sm" disabled={status === "saving"}>
          {status === "saving" ? "Sending…" : "Send request"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          asChild
          onClick={() => track("whatsapp_clicked", { from: "lead_form" })}
        >
          <a
            href={leadWhatsAppLink(
              leadSummary({
                name: values.name || "—",
                area: values.area || "—",
                service: values.service || "—",
                problem_description: values.problem_description || "—",
                urgency: values.urgency || urgency,
                phone: values.phone,
                preferred_time: values.preferred_time,
              }),
            )}
            target="_blank"
            rel="noreferrer"
          >
            Continue on WhatsApp
          </a>
        </Button>
      </div>
    </form>
  );
};

export default ADAssistLeadForm;
