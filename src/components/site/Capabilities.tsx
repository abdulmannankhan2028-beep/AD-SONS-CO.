import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { capabilities } from "@/data/capabilities";
import { waLink } from "@/lib/contact";
import Reveal from "./Reveal";
import ManagedImage from "./ManagedImage";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Capabilities = () => (
  <section id="commercial" className="section border-y border-border bg-secondary/40">
    <div className="container-px mx-auto max-w-7xl">
      <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <span className="eyebrow">What We Build</span>
          <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Plumbing-led MEP for
            <br />
            <span className="text-gradient-gold">commercial &amp; industrial scale.</span>
          </h2>
        </div>
        <p className="text-muted-foreground lg:pb-2">
          Plumbing leads every package, coordinated with electrical and mechanical services on live
          construction programmes — plazas, malls, marts, office towers and industrial plant rooms.
          Residential plumbing continues as a supporting service.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {capabilities.map((c, index) => (
          <Reveal key={c.id} delay={index * 80}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-lift">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ManagedImage
                  slotId={`capability.${c.id}`}
                  fallback={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-service-overlay" />
                {c.isPlaceholder && (
                  <span className="absolute right-3 top-3 rounded-full border border-white/25 bg-ink/60 px-2.5 py-1 text-[9px] uppercase tracking-widest text-white/70 backdrop-blur">
                    Photo slot
                  </span>
                )}
                <h3 className="absolute inset-x-5 bottom-4 font-display text-xl font-extrabold text-white sm:text-2xl">
                  {c.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-gold">{c.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.details}</p>
                <ul className="mt-4 flex-1 space-y-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" className="bg-primary text-primary-foreground shadow-soft hover:bg-primary-soft hover:text-primary-foreground active:bg-primary-soft focus-visible:bg-primary-soft">View details <ArrowRight className="h-4 w-4" /></Button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[85vh] overflow-y-auto rounded-lg border-border bg-card text-card-foreground">
                      <DialogHeader>
                        <DialogTitle className="font-display text-2xl text-ink">{c.title}</DialogTitle>
                        <DialogDescription>{c.tagline}</DialogDescription>
                      </DialogHeader>
                      <p className="text-sm leading-relaxed text-muted-foreground">{c.details}</p>
                      <ul className="space-y-3 py-3">
                        {c.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{point}
                          </li>
                        ))}
                      </ul>
                      <Button asChild variant="gold">
                        <a href="/#quote">Request a site visit <ArrowRight className="h-4 w-4" /></a>
                      </Button>
                    </DialogContent>
                  </Dialog>
                  <a
                    href="#quote"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-gold"
                  >
                    Request a site visit
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="mt-10">
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-gold/35 bg-primary-soft/70 p-7 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              Have a plaza, mall or factory project?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your drawings or site details and we will come back with a scope and a fixed
              commercial quotation.
            </p>
          </div>
          <Button asChild variant="whatsapp" size="lg" className="shrink-0">
            <a
              href={waLink("Hi, I have a commercial/industrial project to discuss.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Talk to our project team
            </a>
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Capabilities;
