import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { disciplines, services } from "@/data/services";
import { bookServiceMessage, waLink } from "@/lib/contact";
import Reveal from "./Reveal";
import ManagedImage from "./ManagedImage";

const Services = () => (
  <section id="services" className="section bg-secondary/40">
    <span id="service-catalogue" className="block h-0" aria-hidden="true" />
    <div className="container-px mx-auto max-w-7xl">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <span className="eyebrow">Service Catalogue</span>
        <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Plumbing-led <span className="text-gradient-gold">MEP services.</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Plumbing first, Electrical second, and Mechanical alongside. Enquire about any service on WhatsApp —
          scope and price are confirmed before work begins.
        </p>
      </Reveal>

      {disciplines.map((discipline) => (
      <div key={discipline} className="mt-12 first:mt-0">
      <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-extrabold text-ink">
        <span className="h-px w-8 bg-gold" />
        {discipline}
        {discipline === "Plumbing" && <span className="text-xs font-bold uppercase tracking-widest text-gold">Flagship</span>}
      </h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.filter((s) => s.discipline === discipline).map((service, index) => (
          <Reveal key={service.id} delay={index * 60}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-card ring-1 ring-inset ring-background/40 transition-[transform,box-shadow,border-color] duration-500 ease-out md:hover:-translate-y-1 md:hover:border-gold/50 md:hover:shadow-soft">
              <Link to="/services/$serviceId" params={{ serviceId: service.id }} className="relative block aspect-[4/3] overflow-hidden" aria-label={`View details for ${service.name}`}>
                <ManagedImage
                  slotId={`service.${service.id}`}
                  fallback={service.image}
                  alt={service.imageIsIllustrative ? `${service.name} — illustrative example, not AD Sons project photography` : `${service.name} by AD Sons & Co.`}
                  title={service.imageCredit}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 md:group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-gold transition-transform duration-700 ease-out md:group-hover:scale-x-100" />
                <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-gold/40 bg-ink/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-gold backdrop-blur-sm">
                  {service.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5 pt-4">
                {service.imageIsIllustrative && <p className="mb-2 text-[10px] text-muted-foreground">Illustrative example<span className="sr-only"> — not an AD Sons project. Source: {service.imageCredit}, {service.imageSource}</span></p>}
                <div className="flex items-center gap-1.5 text-xs">
                  {service.rating ? (
                    <>
                      <Star className="h-3.5 w-3.5 fill-star text-star" />
                      <span className="font-semibold text-ink">{service.rating}</span>
                      <span className="h-3 w-px bg-border" />
                    </>
                  ) : null}
                  <span className="uppercase tracking-wider text-muted-foreground">{service.unit}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-ink transition-colors duration-300 md:group-hover:text-gold">
                  <Link to="/services/$serviceId" params={{ serviceId: service.id }}>{service.name}</Link>
                </h3>
                <div className="my-4 h-px w-full hairline opacity-60" />
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <Button
                  asChild
                  variant="whatsapp"
                  className="mt-5 w-full transition-all duration-300 md:group-hover:shadow-glow active:bg-gold active:text-gold-foreground focus-visible:bg-gold focus-visible:text-gold-foreground"
                >
                  <a
                    href={waLink(bookServiceMessage(service.name))}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book on WhatsApp
                  </a>
                </Button>
                <Button asChild className="mt-2 w-full bg-primary text-primary-foreground shadow-soft hover:bg-primary-soft hover:text-primary-foreground active:bg-primary-soft focus-visible:bg-primary-soft">
                  <Link to="/services/$serviceId" params={{ serviceId: service.id }}>
                    View details
                  </Link>
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      </div>
      ))}
    </div>
  </section>
);

export default Services;
