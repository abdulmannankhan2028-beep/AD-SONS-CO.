import type { Lead } from "./types";

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

/** Sends a lead notification via Resend. Throws unless Resend confirms delivery was accepted. */
export async function sendLeadEmail(lead: Lead) {
  const apiKey = process.env["RESEND_API_KEY"];
  const to = process.env["LEAD_NOTIFICATION_EMAIL"];
  const from = process.env["EMAIL_FROM"];
  if (!apiKey || !to || !from) throw new Error("email_not_configured");

  const rows: [string, string | undefined][] = [
    ["Priority", lead.priority],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["WhatsApp", lead.whatsapp],
    ["Area", lead.area],
    ["Service", lead.service],
    ["Problem", lead.problem_description],
    ["Urgency", lead.urgency],
    ["Preferred time", lead.preferred_time],
    ["Notes", lead.additional_notes],
    ["Source page", lead.source_page],
    ["Received", lead.created_at],
  ];
  const html = `<h2>New AD Assist service request</h2><table cellpadding="6" style="border-collapse:collapse">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v!)}</td></tr>`)
    .join("")}</table>`;
  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from,
      to: to
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      subject: `[${lead.priority}] ${lead.service} — ${lead.name} (${lead.area})`,
      html,
      text,
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`[lead-email] Resend failed [${res.status}]: ${body.slice(0, 500)}`);
    throw new Error(`email_failed_${res.status}`);
  }
}
