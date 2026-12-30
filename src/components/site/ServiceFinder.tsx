import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "./Reveal";
import { track } from "@/lib/ad-assist/analytics";
import { openADAssist } from "@/lib/ad-assist/open";
import { adServices } from "@/data/business";
import { waLink } from "@/lib/contact";

const SERVICE_OPTIONS = adServices.map((service) => ({
  label: service.name,
  service: service.name,
}));

const STEPS = ["Choose the service", "Get the recommendation", "Contact AD Sons"];

const ServiceFinder = () => {
  const [selected, setSelected] = useState<(typeof SERVICE_OPTIONS)[number] | null>(null);
  const step = selected ? 2 : 1;

  return (
    <section id="find-my-service" className="section bg-muted/30">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Find My Service</span>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] text-ink sm:text-5xl">
            What best describes <span className="text-gradient-gold">your requirement?</span>
          </h2>
          <div className="mt-7 h-px w-40 hairline" />
          <p className="mt-6 text-lg font-light leading-relaxed text-muted-foreground">
            Plumbing first, then Electrical and Mechanical — three quick steps to the right AD Sons team.
          </p>
        </Reveal>

        <ol className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          {STEPS.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <li key={s} className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500 ${
                    done
                      ? "border-transparent bg-gradient-gold text-gold-foreground shadow-glow"
                      : active
                        ? "border-gold text-gold"
                        : "border-border text-muted-foreground"
                  }`}
                >
                  {done ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`text-sm font-semibold ${done || active ? "text-ink" : "text-muted-foreground"}`}
                >
                  {s}
                </span>
                {i < STEPS.length - 1 && <span className="hidden h-px w-10 hairline sm:block" />}
              </li>
            );
          })}
        </ol>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((p, i) => {
              const isSel = selected?.label === p.label;
              return (
                <button
                  key={p.label}
                  type="button"
                  aria-pressed={isSel}
                  onClick={() => {
                    setSelected(p);
                    track("service_selected", { service: p.label });
                  }}
                  className={`group relative flex min-h-16 items-center gap-4 overflow-hidden rounded-xl border px-4 py-3 text-left transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-gold/60 ${
                    isSel
                      ? "border-gold bg-card shadow-glow"
                      : "border-border bg-card/60 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-card"
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1 transition-all duration-300 ${isSel ? "bg-gradient-gold" : "bg-transparent group-hover:bg-gold/40"}`}
                  />
                  <span
                    className={`font-display text-xs font-bold tabular-nums ${isSel ? "text-gold" : "text-muted-foreground"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-sm font-semibold leading-snug text-ink">{p.label}</span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSel
                        ? "border-transparent bg-gradient-gold text-gold-foreground"
                        : "border-border text-transparent group-hover:border-gold/50"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-32 self-start rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">
              Recommendation
            </span>
            <p className="mt-4 text-sm text-muted-foreground">Based on what you selected:</p>
            <p className="mt-2 font-display text-2xl font-bold leading-snug text-ink">
              {selected ? (
                <>
                  The relevant service appears to be{" "}
                  <span className="text-gradient-gold">{selected.service}</span>.
                </>
              ) : (
                <>
                  Pick the option that fits your{" "}
                  <span className="text-gradient-gold">problem</span>.
                </>
              )}
            </p>
            <div className="my-6 h-px w-full hairline" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              This may require an on-site check by an AD Sons &amp; Co. technician — AD Assist can
              take your details and start a service request.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() =>
                  openADAssist(
                    selected
                      ? `I need help with ${selected.service}.`
                      : "I have a plumbing, electrical or mechanical enquiry.",
                  )
                }
              >
                Ask AD Assist
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button asChild variant="whatsapp" className="w-full">
                <a
                  href={waLink(selected ? `Hi, I need help with ${selected.service}.` : "Hi, I have a plumbing, electrical or mechanical enquiry.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFinder;
