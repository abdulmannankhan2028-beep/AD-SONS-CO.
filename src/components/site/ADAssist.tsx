import { useEffect, useRef, useState } from "react";
import { MessageSquareText, X, Phone, Send, AlertTriangle, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, waLink } from "@/lib/contact";
import { track } from "@/lib/ad-assist/analytics";
import { leadSummary, leadWhatsAppLink } from "@/lib/ad-assist/whatsapp";
import { AD_ASSIST_OPEN_EVENT } from "@/lib/ad-assist/open";
import type { ChatMessage, Lead } from "@/lib/ad-assist/types";
import ADAssistLeadForm from "./ADAssistLeadForm";

const OPENING =
  "Hi, I'm AD Assist. I can help with Plumbing, Electrical or Mechanical (MEP) enquiries — find the right service, answer questions, and start a service request. What's going on?";

const QUICK_ACTIONS = [
  "Commercial Plumbing",
  "Electrical",
  "Mechanical / HVAC",
  "Emergency Plumbing",
  "Leak",
  "Drain Problem",
  "Pipe Problem",
  "Water Heater",
  "Toilet / Bathroom",
  "Water Tank",
  "Get a Quote",
  "Book a Service",
];

const EMERGENCY_RE = /emergenc|urgent|flood|burst|overflow|leaking badly|major leak/i;

const ADAssist = () => {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: OPENING },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [offline, setOffline] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [lead, setLead] = useState<Lead | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, showForm, lead, sending]);

  useEffect(() => {
    if (open) track("ai_assistant_opened");
  }, [open]);

  useEffect(() => {
    const handler = (event: Event) => {
      setOpen(true);
      const message = (event as CustomEvent<{ message?: string }>).detail?.message;
      if (message) setInput(message);
    };
    window.addEventListener(AD_ASSIST_OPEN_EVENT, handler);
    return () => window.removeEventListener(AD_ASSIST_OPEN_EVENT, handler);
  }, []);

  const send = async (text: string) => {
    const content = text.trim().slice(0, 1200);
    if (!content || sending) return;
    if (!started) {
      track("ai_assistant_started");
      setStarted(true);
    }
    if (EMERGENCY_RE.test(content)) {
      setEmergency(true);
      track("emergency_request");
    }

    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setSending(true);
    setOffline(false);

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(-20),
          sourcePage: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { reply: string; lead?: Lead };
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
      if (data.lead) setLead(data.lead);
    } catch {
      setOffline(true);
    } finally {
      setSending(false);
    }
  };

  const panelBody = (
    <>
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {emergency && (
          <div className="flex gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-[12px] text-ink">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <p>
              <span className="font-semibold">Emergency Plumbing Request.</span> If water is
              actively causing damage, stop using the affected fixture and, where you can safely do
              so, shut off the relevant water supply. I can also start an emergency service request.
            </p>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "assistant" ? (
            <p key={i} className="max-w-[92%] text-sm leading-relaxed whitespace-pre-line text-ink">
              {m.content}
            </p>
          ) : (
            <p
              key={i}
              className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm leading-relaxed text-primary-foreground"
            >
              {m.content}
            </p>
          ),
        )}

        {sending && <p className="text-sm text-muted-foreground">AD Assist is typing…</p>}

        {offline && (
          <div className="rounded-xl border border-border bg-muted/40 p-3 text-[12px] text-ink">
            <p className="font-semibold">AD Assist is temporarily unavailable.</p>
            <p className="mt-1 text-muted-foreground">
              You can still contact AD Sons &amp; Co. directly.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                asChild
                size="sm"
                variant="whatsapp"
                onClick={() => track("whatsapp_clicked", { from: "fallback" })}
              >
                <a href={waLink("Hi, I have an MEP / plumbing enquiry.")} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a href={`tel:${PHONE}`}>Call us</a>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setShowForm(true);
                  track("lead_form_started", { from: "fallback" });
                }}
              >
                Service request form
              </Button>
            </div>
          </div>
        )}

        {!started && !showForm && (
          <div className="flex flex-wrap gap-2 pt-1">
            {QUICK_ACTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => {
                  track("service_selected", { service: q });
                  void send(q);
                }}
                className="rounded-full border border-border px-3 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-gold hover:text-gold"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {lead && (
          <div className="rounded-xl border border-gold/40 bg-gold/5 p-3 text-[12px] text-ink">
            <p className="font-semibold">Your request has been sent to AD Sons &amp; Co.</p>
            <p className="mt-1 text-muted-foreground">
              AD Sons &amp; Co. can now review your enquiry and contact you using the details you
              provided.
            </p>
            <Button
              asChild
              size="sm"
              variant="whatsapp"
              className="mt-3"
              onClick={() => track("whatsapp_clicked", { from: "lead_success" })}
            >
              <a href={leadWhatsAppLink(leadSummary(lead))} target="_blank" rel="noreferrer">
                Continue on WhatsApp
              </a>
            </Button>
          </div>
        )}

        {showForm && !lead && (
          <div className="rounded-xl border border-border bg-card p-3">
            <ADAssistLeadForm
              urgency={emergency ? "Emergency" : "Normal"}
              onSubmitted={(l) => {
                setLead(l);
                setShowForm(false);
                setMessages((m) => [
                  ...m,
                  {
                    role: "assistant",
                    content:
                      "Your request has been sent. AD Sons & Co. can now review your enquiry and contact you using the details you provided.",
                  },
                ]);
              }}
            />
          </div>
        )}
      </div>

      <div className="border-t border-border bg-card px-3 py-3">
        {!showForm && !lead && (
          <button
            type="button"
            onClick={() => {
              setShowForm(true);
              track("lead_form_started", { from: "panel" });
            }}
            className="mb-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold hover:underline"
          >
            <ClipboardList className="h-3.5 w-3.5" />
            Start a service request
          </button>
        )}
        <form
          className="flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
        >
          <label htmlFor="ad-assist-input" className="sr-only">
            Message AD Assist
          </label>
          <textarea
            id="ad-assist-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send(input);
              }
            }}
            rows={1}
            maxLength={1200}
            placeholder="Describe your plumbing, electrical or mechanical requirement…"
            className="max-h-28 min-h-10 flex-1 resize-y rounded-xl border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
          <Button
            type="submit"
            size="icon"
            variant="gold"
            disabled={sending || !input.trim()}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </>
  );

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AD Assist"
          className="fixed bottom-5 right-4 z-50 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-gold/60 bg-primary text-primary-foreground shadow-card transition-transform duration-300 hover:scale-105 sm:bottom-6 sm:right-6"
        >
          <MessageSquareText className="h-4 w-4 text-gold" />
          <span className="mt-0.5 text-[9px] font-bold leading-none tracking-wide">AD Assist</span>
          <span className="pointer-events-none absolute inset-0 animate-[spin_4s_linear_infinite]">
            <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-primary bg-destructive" />
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="AD Assist"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] max-h-[calc(100dvh-3rem)] flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-card animate-fade-up sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[400px] sm:rounded-2xl"
        >
          <header className="flex shrink-0 items-center gap-3 border-b border-border bg-primary px-4 py-3 text-primary-foreground">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground">
              <MessageSquareText className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold">AD Assist</p>
              <p className="text-[11px] text-primary-foreground/70">
                Plumbing-led MEP, sorted.
              </p>
            </div>
            <a
              href={`tel:${PHONE}`}
              aria-label="Call AD Sons & Co."
              className="ml-auto rounded-full p-2 transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AD Assist"
              className="rounded-full p-2 transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </header>
          {panelBody}
        </div>
      )}
    </>
  );
};

export default ADAssist;
