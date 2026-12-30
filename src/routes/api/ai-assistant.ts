import { createFileRoute } from "@tanstack/react-router";
import { GoogleGenAI, Type, type Content, type Part } from "@google/genai";
import { z } from "zod";

import { AD_ASSIST_SYSTEM_PROMPT } from "@/lib/ad-assist/prompt";
import { leadSchema, sanitizeLead } from "@/lib/ad-assist/lead";
import { sendLeadEmail } from "@/lib/ad-assist/email.server";
import { leadSummary } from "@/lib/ad-assist/whatsapp";
import { business, serviceNames } from "@/data/business";
import { PHONE, WHATSAPP_NUMBER } from "@/lib/contact";
import { areaNames } from "@/data/areas";

const MODEL = "gemini-2.5-flash";
const MAX_MESSAGE_LENGTH = 1200;
const MAX_MESSAGES = 30;

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
      }),
    )
    .min(1)
    .max(MAX_MESSAGES),
  sourcePage: z.string().max(200).optional(),
});

/* ---------------------------------- rate limit --------------------------------- */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

/* ------------------------------------ tools ------------------------------------ */

const str = { type: Type.STRING };
const optStr = { type: Type.STRING, nullable: true };

const functionDeclarations = [
  {
    name: "create_lead",
    description:
      "Submit a service request for the visitor. Only call once the visitor has provided their name, phone number, area, service, problem description, urgency and preferred time.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        name: str,
        phone: str,
        whatsapp: optStr,
        area: str,
        service: str,
        problem_description: str,
        urgency: str,
        preferred_time: optStr,
        additional_notes: optStr,
      },
      required: ["name", "phone", "area", "service", "problem_description", "urgency"],
    },
  },
  {
    name: "get_business_info",
    description:
      "Look up approved AD Sons & Co. business information: services, areas or contact channels.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        topic: {
          type: Type.STRING,
          enum: ["services", "areas", "contact", "customer_types", "projects"],
        },
      },
      required: ["topic"],
    },
  },
];

function businessInfo(topic: string) {
  switch (topic) {
    case "services":
      return { services: serviceNames };
    case "areas":
      return { areas: areaNames };
    case "contact":
      return {
        phone: process.env["BUSINESS_CONTACT_PHONE"] ?? PHONE,
        whatsapp: process.env["BUSINESS_WHATSAPP"] ?? WHATSAPP_NUMBER,
      };
    case "customer_types":
      return { customer_types: business.customerTypes };
    case "projects":
      return { projects: business.projects };
    default:
      return { error: "unknown topic" };
  }
}

/* ------------------------------------ gemini ----------------------------------- */

async function callGemini(ai: GoogleGenAI, contents: Content[], attempt = 0): Promise<Content> {
  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents,
      config: {
        systemInstruction: AD_ASSIST_SYSTEM_PROMPT,
        tools: [{ functionDeclarations }],
      },
    });
    const content = response.candidates?.[0]?.content ?? { role: "model", parts: [] };
    return { role: "model", parts: content.parts ?? [] };
  } catch (error) {
    const status = (error as { status?: number }).status ?? 0;
    if ((status === 429 || status >= 500) && attempt < 2) {
      await new Promise((r) => setTimeout(r, 800 * 2 ** attempt + Math.random() * 300));
      return callGemini(ai, contents, attempt + 1);
    }
    throw error;
  }
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

/* ----------------------------------- handler ----------------------------------- */

export const Route = createFileRoute("/api/ai-assistant")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["GEMINI_API_KEY"];
        if (!apiKey) return json({ error: "assistant_unavailable" }, 503);

        const ip =
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          request.headers.get("cf-connecting-ip") ??
          "anonymous";
        if (rateLimited(ip)) return json({ error: "rate_limited" }, 429);

        let parsed;
        try {
          parsed = requestSchema.parse(await request.json());
        } catch {
          return json({ error: "invalid_request" }, 400);
        }

        const contents: Content[] = parsed.messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));
        // Gemini requires the conversation to start with a user turn.
        while (contents[0]?.role === "model") contents.shift();
        if (contents.length === 0) return json({ error: "invalid_request" }, 400);

        const ai = new GoogleGenAI({ apiKey });

        let lead: ReturnType<typeof sanitizeLead> | undefined;
        let whatsappSummary: string | undefined;

        try {
          for (let step = 0; step < 4; step += 1) {
            const content = await callGemini(ai, contents);
            const parts: Part[] = content.parts ?? [];
            const calls = parts.filter((p) => p.functionCall);

            if (calls.length === 0) {
              const text = parts
                .map((p) => p.text ?? "")
                .join("")
                .trim();
              const reply =
                text ||
                "I don't want to give you incorrect information. I can take your details and have AD Sons & Co. confirm it with you.";
              return json({ reply, lead, whatsappSummary });
            }

            contents.push(content);
            const responses: Part[] = [];

            for (const part of calls) {
              const name = part.functionCall?.name ?? "";
              const args = (part.functionCall?.args ?? {}) as Record<string, unknown>;
              let result: Record<string, unknown>;

              if (name === "create_lead") {
                const cleaned = Object.fromEntries(
                  Object.entries(args).map(([k, v]) => [k, v == null ? "" : String(v)]),
                );
                const validated = leadSchema.safeParse({
                  ...cleaned,
                  source_page: parsed.sourcePage ?? "",
                });
                if (!validated.success) {
                  result = {
                    ok: false,
                    error: "Missing or invalid fields. Ask the visitor for the missing details.",
                    issues: validated.error.issues.map((i) => i.path.join(".")),
                  };
                } else {
                  const candidate = sanitizeLead(validated.data);
                  try {
                    await sendLeadEmail(candidate);
                    lead = candidate;
                    whatsappSummary = leadSummary(candidate);
                    result = { ok: true, delivered: true, priority: candidate.priority };
                  } catch (err) {
                    console.error("[ad-assist] lead email failed", err);
                    result = {
                      ok: false,
                      error:
                        "The request could not be delivered right now. Apologise and ask the visitor to continue on WhatsApp or call instead. Do not say the request was received.",
                    };
                  }
                }
              } else if (name === "get_business_info") {
                result = businessInfo(String(args["topic"] ?? ""));
              } else {
                result = { error: "unknown_tool" };
              }

              responses.push({ functionResponse: { name, response: result } });
            }

            contents.push({ role: "user", parts: responses });
          }

          return json({
            reply: lead
              ? "Your request has been sent to AD Sons & Co. You can also continue on WhatsApp."
              : "Sorry, I couldn't finish that. Please continue on WhatsApp or call us.",
            lead,
            whatsappSummary,
          });
        } catch (error) {
          console.error("[ad-assist]", error);
          return json({ error: "assistant_unavailable" }, 503);
        }
      },
    },
  },
});
