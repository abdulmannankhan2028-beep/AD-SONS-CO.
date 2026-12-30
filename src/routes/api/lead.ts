import { createFileRoute } from "@tanstack/react-router";

import { leadSchema, sanitizeLead } from "@/lib/ad-assist/lead";
import { sendLeadEmail } from "@/lib/ad-assist/email.server";

const hits = new Map<string, { count: number; reset: number }>();

function limited(key: string) {
  const now = Date.now();
  const e = hits.get(key);
  if (!e || e.reset < now) {
    hits.set(key, { count: 1, reset: now + 60_000 });
    return false;
  }
  e.count += 1;
  return e.count > 5;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip =
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          request.headers.get("cf-connecting-ip") ??
          "anonymous";
        if (limited(ip)) return json({ ok: false, error: "rate_limited" }, 429);

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "invalid_request" }, 400);
        }

        const parsed = leadSchema.safeParse(body);
        if (!parsed.success) {
          return json(
            {
              ok: false,
              error: "invalid_lead",
              issues: parsed.error.issues.map((i) => i.path.join(".")),
            },
            400,
          );
        }

        const lead = sanitizeLead(parsed.data);
        try {
          await sendLeadEmail(lead);
        } catch (err) {
          console.error("[lead]", err);
          return json({ ok: false, error: "email_failed" }, 502);
        }

        return json({ ok: true, lead });
      },
    },
  },
});
