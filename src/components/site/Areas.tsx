import { MapPin, ArrowUpRight } from "lucide-react";
import { waLink } from "@/lib/contact";
import Reveal from "./Reveal";

const areas = [
  "Bahria Town Lahore",
  "DHA Lahore (All Phases)",
  "Orchard Scheme",
  "Lake City",
  "Wapda Town",
  "Model Town",
  "Johar Town",
  "Gulberg",
  "Cantt Areas",
  "Askari Housing",
  "Valencia Town",
  "Faisal Town",
];

const Areas = () => {
  return (
    <section id="areas" className="section bg-background">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-20 items-start">
          <Reveal>
            <span className="eyebrow">Service Areas</span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold text-ink leading-[1.04]">
              Proudly serving
              <br />
              <span className="text-gradient-gold">across Lahore.</span>
            </h2>
            <div className="mt-7 h-px w-40 hairline" />
            <p className="mt-7 text-muted-foreground text-lg font-light leading-relaxed">
              Based in Bahria Town and covering every major housing society and commercial zone
              nearby. Not sure if we reach you? Just ask.
            </p>
          </Reveal>

          <div>
            <Reveal>
              <a
                href={waLink(`Do you serve ${areas[0]}?`)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-5 rounded-2xl border border-gold/40 bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
                  <MapPin className="h-6 w-6" strokeWidth={2.4} />
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-bold uppercase tracking-widest text-gold">
                    Home Base
                  </span>
                  <span className="mt-1 block font-display text-xl font-bold text-ink">
                    {areas[0]}
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
            <p className="mt-8 mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Also covering
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-border">
              {areas.slice(1).map((a, i) => (
                <Reveal key={a} delay={(i % 2) * 70}>
                  <a
                    href={waLink(`Do you serve ${a}?`)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 border-b border-border px-2 py-4 transition-colors duration-300 hover:bg-gold-soft/40"
                  >
                    <span className="font-display text-xs font-bold tabular-nums text-gold/70">
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-sm font-semibold text-ink transition-colors group-hover:text-gold">
                      {a}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-gold/50 transition-colors group-hover:text-gold" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Areas;
