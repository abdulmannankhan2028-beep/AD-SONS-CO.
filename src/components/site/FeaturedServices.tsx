import { ArrowRight, Droplets, Pipette, Wind, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import Reveal from "./Reveal";
import ManagedImage from "./ManagedImage";

const featured = [
  { service: services.find((s) => s.id === "commercial-plumbing"), icon: Droplets, title: "Commercial Plumbing" },
  { service: services.find((s) => s.id === "pump-rooms"), icon: Pipette, title: "Pump Rooms & Risers" },
  { service: services.find((s) => s.id === "power-distribution"), icon: Zap, title: "Electrical Power" },
  { service: services.find((s) => s.id === "hvac-ventilation"), icon: Wind, title: "Mechanical / HVAC" },
].filter(
  (
    item,
  ): item is {
    service: NonNullable<(typeof item)["service"]>;
    icon: typeof Droplets;
    title: string;
  } => Boolean(item.service),
);

const FeaturedServices = () => (
  <section className="relative border-b border-border bg-background py-12 lg:py-16">
    <div className="container-px mx-auto max-w-7xl">
      <div className="grid items-stretch gap-8 lg:grid-cols-[0.72fr_1.8fr]">
        <Reveal className="flex flex-col justify-center">
          <span className="featured-kicker">Our Services</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink">
            Plumbing-Led MEP Solutions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Plumbing first, Electrical as our second pillar, and Mechanical alongside — for
            commercial plazas, malls, offices and industrial facilities.
          </p>
          <Button asChild variant="outline" size="sm" className="mt-6 w-fit">
            <a href="#service-catalogue">
              View All Services <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map(({ service, icon: Icon, title }, index) => (
            <Reveal key={service.id} delay={index * 70}>
              <article className="group h-full overflow-hidden rounded-lg border border-border bg-card">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <ManagedImage
                    slotId={`service.${service.id}`}
                    fallback={service.image}
                    alt={service.imageIsIllustrative ? `${title} — illustrative example, not AD Sons project photography` : `${title} by AD Sons & Co.`}
                    title={service.imageCredit}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-service-overlay" />
                </div>
                <div className="relative p-4 pt-6">
                  <span className="absolute -top-5 left-4 flex h-10 w-10 items-center justify-center rounded-md border border-border bg-primary text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-sm font-bold text-gold">{title}</h3>
                  {service.imageIsIllustrative && <p className="mt-1 text-[10px] text-muted-foreground">Illustrative example<span className="sr-only"> — not an AD Sons project. Source: {service.imageCredit}</span></p>}
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <Link
                    to="/services/$serviceId"
                    params={{ serviceId: service.id }}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold"
                  >
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedServices;
