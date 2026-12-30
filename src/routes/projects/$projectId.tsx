import QuoteForm from "@/components/site/QuoteForm";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
} from "lucide-react";

import ADAssist from "@/components/site/ADAssist";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import ManagedImage from "@/components/site/ManagedImage";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { waLink } from "@/lib/contact";

export const Route = createFileRoute("/projects/$projectId")({
  head: ({ params }) => {
    const project = projects.find((item) => item.id === params.projectId);
    const title = project
      ? `${project.name} — Plumbing & MEP Project | AD Sons & Co.`
      : "Commercial Project | AD Sons & Co.";
    const description = project?.summary ?? "Plumbing-led MEP projects by AD Sons & Co. in Lahore.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
    };
  },
  component: ProjectDetails,
});

function ProjectDetails() {
  const { projectId } = Route.useParams();
  const project = projects.find((item) => item.id === projectId);
  const [shot, setShot] = useState(0);

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-5 text-center">
        <div>
          <h1 className="font-display text-4xl font-extrabold text-ink">Project not found</h1>
          <Button asChild variant="gold" size="lg" className="mt-7">
            <Link to="/" hash="projects">Return to projects</Link>
          </Button>
        </div>
      </main>
    );
  }

  const gallery = project.gallery ?? [project.image];
  const currentShot = gallery[Math.min(shot, gallery.length - 1)] ?? project.image;
  const relatedProjects = projects.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-primary pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
          <div className="container-px relative mx-auto max-w-7xl">
            <Link
              to="/"
              hash="projects"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              Commercial Projects
            </Link>
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <span className="eyebrow-dark">{project.type}</span>
                <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold text-primary-foreground sm:text-5xl lg:text-6xl">
                  {project.name}
                </h1>
                <p className="mt-4 flex items-center gap-2 text-sm text-accent sm:text-base">
                  <MapPin className="h-4 w-4 text-gold" />
                  {project.location}
                </p>
              </div>
              <span className="w-fit rounded-full border border-gold/40 bg-gold-soft px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
                {project.status}
              </span>
            </div>
          </div>
        </section>

        <section className="section bg-background">
          <div className="container-px mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <Reveal className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                  <ManagedImage
                    key={`${project.id}-${shot}`}
                    slotId={`project.${project.id}.${shot}`}
                    fallback={currentShot}
                    alt={`${project.name} — ${project.type} in ${project.location}`}
                    className="h-full w-full object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-service-overlay" />
                </div>

                {gallery.length > 1 && (
                  <div className="grid grid-cols-3 gap-3">
                    {gallery.map((image, index) => (
                      <button
                        key={`${project.id}-${index}`}
                        type="button"
                        onClick={() => setShot(index)}
                        className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all duration-300 ${
                          index === shot
                            ? "border-gold shadow-glow"
                            : "border-border opacity-70 hover:opacity-100"
                        }`}
                        aria-label={`${project.name} photo ${index + 1}`}
                      >
                        <ManagedImage
                          slotId={`project.${project.id}.${index}`}
                          fallback={image}
                          alt={`${project.name} photo ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                        {project.galleryLabels?.[index] && (
                          <span className="absolute inset-x-0 bottom-0 bg-primary/80 px-2 py-1.5 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-accent backdrop-blur sm:text-[10px]">
                            {project.galleryLabels[index]}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </Reveal>

              <Reveal delay={120} className="flex flex-col">
                <span className="featured-kicker flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Project Overview
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                  Complete project details
                </h2>
                <p className="mt-5 text-base font-light leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <div className="mt-8 grid min-w-0 grid-cols-3 gap-2 sm:gap-3">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="min-w-0 rounded-xl border border-border bg-primary-soft/60 px-1.5 py-4 text-center sm:px-3"
                    >
                      <div className="font-display text-xs font-extrabold leading-tight text-ink sm:text-lg">
                        {stat.value}
                      </div>
                      <div className="mt-1 break-words text-[9px] uppercase tracking-[0.08em] text-muted-foreground sm:text-[10px] sm:tracking-[0.16em]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="mt-9 font-display text-xl font-extrabold text-ink">Project Scope</h3>
                <ul className="mt-5 space-y-3">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button asChild variant="whatsapp" size="lg" className="mt-9 w-full">
                  <a
                    href={waLink(
                      `Hi, I saw ${project.name} on your website. I want to discuss a commercial/industrial project.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Discuss a project like this
                  </a>
                </Button>
                <div className="mt-10">
                  <QuoteForm subject={project.name} />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section border-t border-border bg-card">
          <div className="container-px mx-auto max-w-7xl">
            <Reveal>
              <span className="eyebrow">More Commercial Work</span>
              <h2 className="mt-6 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Related projects
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {relatedProjects.map((item) => (
                <Reveal key={item.id}>
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: item.id }}
                    className="group block overflow-hidden rounded-2xl border border-border bg-background shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/60"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <ManagedImage
                        slotId={`project.${item.id}.0`}
                        fallback={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                        {item.type}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-extrabold text-ink">
                        {item.name}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ADAssist />
    </div>
  );
}