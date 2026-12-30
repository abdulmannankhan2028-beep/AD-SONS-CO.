import QuoteForm from "@/components/site/QuoteForm";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, CheckCircle2, MessageCircle, Star, X } from "lucide-react";

import ADAssist from "@/components/site/ADAssist";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import ManagedImage from "@/components/site/ManagedImage";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { bookServiceMessage, waLink } from "@/lib/contact";

const packageIncludes = [
  "Site assessment and scope review",
  "Skilled service labour",
  "Standard tools and equipment",
  "Work-area cleanup after service",
  "Price confirmation before work begins",
  "Workmanship support after completion",
];

const packageExcludes = [
  "Replacement parts and materials unless quoted",
  "Civil or masonry work unless agreed",
  "Work by other trades outside the agreed MEP scope",
  "Any additional work not listed in the booking",
];

export const Route = createFileRoute("/services/$serviceId")({
  head: ({ params }) => {
    const s = services.find((i) => i.id === params.serviceId);
    const title = s ? `${s.name} in Lahore | AD Sons & Co.` : "MEP Service | AD Sons & Co.";
    const description = s?.description ?? "Plumbing-led MEP services by AD Sons & Co. in Lahore.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServiceDetails,
});

function ServiceDetails() {
  const { serviceId } = Route.useParams();
  const service = services.find((i) => i.id === serviceId);

  if (!service) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-5 text-center">
        <div>
          <h1 className="font-display text-4xl font-extrabold text-ink">Service not found</h1>
          <Button asChild variant="gold" size="lg" className="mt-7">
            <Link to="/" hash="services">Return to services</Link>
          </Button>
        </div>
      </main>
    );
  }

  const points = [
    `${service.discipline} work coordinated within a plumbing-led MEP scope`,
    `Billed ${service.unit.toLowerCase()} — quote confirmed before work`,
    ...(service.rating ? [`Rated ${service.rating} by our customers`] : []),
    "Booking by WhatsApp, phone or the enquiry form",
    "Materials, if needed, quoted separately",
  ];
  const others = services.filter((i) => i.id !== service.id && i.discipline === service.discipline).slice(0, 4);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-primary pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
          <div className="container-px relative mx-auto max-w-7xl">
            <Link
              to="/"
              hash="services"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Link>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="eyebrow">{service.category}</span>
                <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">
                  {service.name}
                </h1>
                <p className="mt-4 text-primary-foreground/80">{service.description}</p>
                <div className="mt-5 flex items-center gap-3 text-primary-foreground">
                  {service.rating ? (
                    <>
                      <Star className="h-4 w-4 fill-star text-star" />
                      <span className="font-semibold">{service.rating}</span>
                      <span className="text-primary-foreground/70">·</span>
                    </>
                  ) : null}
                  <span className="text-primary-foreground/70">{service.discipline} · {service.unit}</span>
                </div>
                <Button asChild variant="whatsapp" size="lg" className="mt-7">
                  <a href={waLink(bookServiceMessage(service.name))} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Book on WhatsApp
                  </a>
                </Button>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <ManagedImage
                  slotId={`service.${service.id}`}
                  fallback={service.image}
                  alt={service.imageIsIllustrative ? `${service.name} — illustrative example, not AD Sons project photography` : `${service.name} by AD Sons & Co.`}
                  title={service.imageCredit}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {service.imageIsIllustrative && <p className="text-xs text-primary-foreground/70 lg:col-start-2">Illustrative example<span className="sr-only"> — not an AD Sons project. Source: {service.imageCredit}, {service.imageSource}</span></p>}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-px mx-auto max-w-7xl">
            <h2 className="font-display text-2xl font-extrabold text-ink">What you get</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-ink/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-14 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.72fr)] lg:gap-8">
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
              <section aria-labelledby="package-includes">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" aria-hidden="true" />
                  <h2 id="package-includes" className="font-display text-2xl font-extrabold text-ink">
                    Package Includes
                  </h2>
                </div>
                <div className="rounded-2xl border border-whatsapp/35 bg-whatsapp/20 p-5 sm:p-6">
                  <ul className="space-y-2">
                    {packageIncludes.map((item) => (
                      <li key={item} className="flex items-center gap-3 rounded-xl bg-whatsapp/25 px-4 py-3 text-sm text-foreground">
                        <Check className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section aria-labelledby="package-excludes">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" aria-hidden="true" />
                  <h2 id="package-excludes" className="font-display text-2xl font-extrabold text-ink">
                    Package Excludes
                  </h2>
                </div>
                <div className="rounded-2xl border border-destructive/40 bg-destructive/25 p-5 sm:p-6">
                  <ul className="space-y-2">
                    {packageExcludes.map((item) => (
                      <li key={item} className="flex items-center gap-3 rounded-xl bg-destructive/30 px-4 py-3 text-sm text-foreground">
                        <X className="h-5 w-5 shrink-0 text-primary-foreground" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
              </div>
              <div className="lg:sticky lg:top-28">
                <QuoteForm subject={service.name} />
              </div>
            </div>

            <h2 className="mt-14 font-display text-2xl font-extrabold text-ink">Other services</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((s) => (
                <article key={s.id} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-colors duration-300 hover:border-gold/60 focus-within:border-gold/60">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ManagedImage slotId={`service.${s.id}`} fallback={s.image} alt={s.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-base font-bold text-ink">{s.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {s.unit}
                    </p>
                    <Button asChild variant="whatsapp" size="sm" className="mt-4 w-full">
                      <a href={waLink(bookServiceMessage(s.name))} target="_blank" rel="noreferrer">
                        Book on WhatsApp
                      </a>
                    </Button>
                    <Button asChild className="mt-2 w-full bg-primary text-primary-foreground shadow-soft hover:bg-primary-soft hover:text-primary-foreground active:bg-primary-soft focus-visible:bg-primary-soft">
                      <Link to="/services/$serviceId" params={{ serviceId: s.id }}>
                        View details
                      </Link>
                    </Button>
                  </div>
                </article>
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
