import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "How quickly can you reach me in an emergency?",
    a: "Our emergency crew is dispatched around the clock and typically reaches Bahria Town, DHA and Orchard within 60 minutes. Call or WhatsApp and we confirm an ETA immediately.",
  },
  {
    q: "Do you charge a call-out or inspection fee?",
    a: "No. Quotations and on-site assessments are free. You only pay the fixed price you approve before work begins.",
  },
  {
    q: "Are your prices fixed or hourly?",
    a: "Fixed. Every job is quoted per unit or per job after assessment, including labour and standard fittings, so there are no surprises at the end.",
  },
  {
    q: "What warranty do you provide?",
    a: "Every job carries a written workmanship warranty. If an issue arises from our work within the warranty period, we return and fix it at no cost.",
  },
  {
    q: "What MEP services do you provide?",
    a: "Plumbing is our flagship service — commercial and industrial plumbing, risers, pump rooms, drainage and washroom fit-outs. We also provide electrical (power distribution, lighting and wiring, cable containment, earthing and maintenance) and mechanical (HVAC, ducting, mechanical pipework, plant rooms) services.",
  },
  {
    q: "Do you handle commercial and industrial work?",
    a: "Yes — plazas, malls, offices, marts, factories and warehouses. We can work outside business hours to avoid disrupting your operations.",
  },
  {
    q: "Do you still do residential plumbing?",
    a: "Yes. Residential plumbing remains available as a supporting service.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Cash, bank transfer and mobile wallets. A detailed receipt is issued for every completed job.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-background">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-20 items-start">
          <Reveal className="lg:sticky lg:top-32">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold text-ink leading-[1.04]">
              Questions,
              <br />
              <span className="text-gradient-gold">answered.</span>
            </h2>
            <div className="mt-7 h-px w-40 hairline" />
            <p className="mt-7 text-muted-foreground text-lg font-light leading-relaxed">
              Still unsure about something? Message us on WhatsApp — we reply in minutes, not days.
            </p>
          </Reveal>

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 60}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-6 flex items-start gap-6 group outline-none active:text-gold focus-visible:text-gold"
                  >
                    <span
                      className={`mt-1 font-display text-xs font-bold tabular-nums transition-colors ${isOpen ? "text-gold" : "text-muted-foreground"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-display text-base sm:text-lg font-bold transition-colors group-hover:text-gold ${isOpen ? "text-gold" : "text-ink"}`}
                      >
                        {f.q}
                      </span>
                      <span
                        className="grid transition-all duration-500 ease-out"
                        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                            {f.a}
                          </span>
                        </span>
                      </span>
                    </span>
                    <span
                      className={`mt-0.5 w-9 h-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-500 ${
                        isOpen
                          ? "rotate-45 bg-gold border-transparent text-gold-foreground shadow-glow"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
