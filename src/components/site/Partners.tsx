import SlotImg from "@/components/site/SlotImg";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { partners } from "@/data/partners";
import Reveal from "./Reveal";

const Partners = () => (
  <section id="partners" className="section relative overflow-hidden bg-primary">
    <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
    <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
    <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />

    <div className="container-px relative mx-auto max-w-7xl">
      <Reveal className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <span className="eyebrow-dark">Permanent Partners</span>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] text-primary-foreground sm:text-5xl">
            Built on lasting
            <br />
            partnerships.
          </h2>
          <p className="mt-5 text-lg font-light leading-relaxed text-primary-foreground/70">
            We work alongside established real estate and development brands across Pakistan — names
            behind the malls, plazas and towers we keep running.
          </p>
        </div>
        <Button asChild variant="glass" size="lg">
          <Link to="/partners">
            Honors &amp; partnerships
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </Reveal>

      <div className="mt-14 border-t border-primary-foreground/10">
        {partners.map((partner, index) => (
          <Reveal key={partner.name} delay={index * 90}>
            <article className="group grid grid-cols-[auto_1fr] items-center gap-4 border-b border-primary-foreground/10 py-6 transition-colors duration-500 hover:border-gold/40 md:grid-cols-[auto_1fr_auto] md:gap-10">
              <span className="w-10 font-display text-2xl font-bold leading-none tabular-nums tracking-widest text-gold/60 transition-colors duration-500 group-hover:text-gold sm:w-14 sm:text-3xl">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="flex min-w-0 items-center gap-4 md:gap-7">
                <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-primary-foreground/95 p-2.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:shadow-glow sm:h-20 sm:w-36">
                  <SlotImg slotId={partner.slotId} src={partner.logo} alt={`${partner.name} logo`} loading="lazy" className="h-full w-full object-contain" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold leading-tight text-primary-foreground transition-colors duration-500 group-hover:text-gold sm:text-2xl">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-xs font-light uppercase tracking-[0.16em] text-primary-foreground/55 sm:text-sm">
                    {partner.description}
                  </p>
                </div>
              </div>

              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/50 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-foreground md:flex">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Partners;
