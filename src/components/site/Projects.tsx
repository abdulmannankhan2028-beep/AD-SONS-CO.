import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Building2, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { waLink } from "@/lib/contact";
import Reveal from "./Reveal";
import ManagedImage from "./ManagedImage";
import RealWorkPortfolio from "./RealWorkPortfolio";

const Projects = () => {
  const [activeId, setActiveId] = useState(projects[0]?.id ?? "");
  const active = projects.find((p) => p.id === activeId) ?? projects[0];
  const [shot, setShot] = useState(0);
  const gallery = active?.gallery ?? (active ? [active.image] : []);
  const currentShot = gallery[Math.min(shot, gallery.length - 1)];

  const select = (id: string) => {
    setActiveId(id);
    setShot(0);
  };

  if (!active || !currentShot) return null;

  return (
    <section id="projects" className="section relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 process-glow" />

      <div className="container-px relative mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <span className="eyebrow">Commercial &amp; Industrial Portfolio</span>
          <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Plazas, malls and <span className="text-gradient-gold">industrial landmarks.</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            The tallest heritage malls and plazas in Bahria Town Lahore carry our work inside their
            walls.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {projects.map((p) => (
              <li
                key={p.id}
                className="group flex min-w-[10rem] flex-col items-center gap-1 rounded-2xl border border-border bg-card px-5 py-4 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/60"
              >
                <span className="font-display text-base font-extrabold leading-tight text-ink">
                  {p.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {p.type}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Project selector */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => select(p.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                p.id === active.id
                  ? "border-gold bg-gold text-gold-foreground shadow-glow"
                  : "border-border bg-card text-ink-soft hover:border-gold/60 hover:text-ink"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* Visual */}
          <Reveal className="flex flex-col gap-3">
            <Link
              to="/projects/$projectId"
              params={{ projectId: active.id }}
              className="relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-card shadow-card sm:aspect-[16/10]"
              aria-label={`View full details for ${active.name}`}
            >
              <ManagedImage
                key={`${active.id}-${shot}`}
                slotId={`project.${active.id}.${shot}`}
                fallback={currentShot}
                alt={`${active.name} — ${active.type} in ${active.location}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-service-overlay" />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-primary/85 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                  {active.type}
                </span>
                <span className="rounded-full bg-primary/85 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent backdrop-blur">
                  {active.status}
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-accent sm:text-3xl">
                    {active.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-accent">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {active.location}
                  </p>
                </div>
                {active.isPlaceholder && (
                  <span className="hidden rounded-full border border-accent/40 bg-primary/70 px-3 py-1 text-[10px] uppercase tracking-widest text-accent backdrop-blur sm:inline">
                    Photo slot — add site photo
                  </span>
                )}
              </div>
            </Link>

            {gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {gallery.map((g, i) => (
                  <button
                    key={`${active.id}-${i}`}
                    onClick={() => setShot(i)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all duration-300 ${
                      i === shot
                        ? "border-gold shadow-glow"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`${active.name} photo ${i + 1}`}
                  >
                    <ManagedImage
                      slotId={`project.${active.id}.${i}`}
                      fallback={g}
                      alt={`${active.name} photo ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {active.galleryLabels?.[i] && (
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-primary/80 px-2 py-1.5 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-accent backdrop-blur sm:text-[10px]">
                        {active.galleryLabels[i]}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          {/* Details */}
          <Reveal delay={120} className="flex">
            <article className="flex w-full flex-col rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
              <span className="featured-kicker flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Project Scope
              </span>
              <p className="mt-5 text-base font-light leading-relaxed text-muted-foreground">
                {active.summary}
              </p>

              <div className="mt-6 grid min-w-0 grid-cols-3 gap-2 sm:gap-3">
                {active.stats.map((s) => (
                  <div
                    key={s.label}
                    className="min-w-0 rounded-xl border border-border bg-primary-soft/60 px-1.5 py-3 text-center sm:px-3"
                  >
                    <div className="font-display text-xs font-extrabold leading-tight text-ink sm:text-lg">
                      {s.value}
                    </div>
                    <div className="mt-1 break-words text-[9px] uppercase tracking-[0.08em] text-muted-foreground sm:text-[10px] sm:tracking-[0.16em]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {active.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button asChild variant="outline" size="lg" className="mt-7 w-full">
                <Link to="/projects/$projectId" params={{ projectId: active.id }}>
                  View Full Details
                </Link>
              </Button>

              <Button asChild variant="whatsapp" size="lg" className="mt-3 w-full">
                <a
                  href={waLink(
                    `Hi, I saw ${active.name} on your website. I want to discuss a commercial/industrial project.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Discuss a project like this
                </a>
              </Button>
            </article>
          </Reveal>
        </div>
        <RealWorkPortfolio />
      </div>
    </section>
  );
};

export default Projects;
