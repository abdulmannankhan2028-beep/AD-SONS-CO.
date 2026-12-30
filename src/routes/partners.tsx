import SlotImg from "@/components/site/SlotImg";
import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";

import ADAssist from "@/components/site/ADAssist";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Recognition from "@/components/site/Recognition";
import Reveal from "@/components/site/Reveal";
import { partners } from "@/data/partners";

const TITLE = "Partners & Honors | AD Sons & Co.";
const DESCRIPTION =
  "Meet AD Sons & Co.'s permanent real estate and development partners and view moments of industry recognition across Pakistan.";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-36 lg:pb-28 lg:pt-44">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
          <div className="container-px relative mx-auto max-w-7xl">
            <span className="eyebrow-dark">Partners &amp; Honors</span>
            <h1 className="mt-7 max-w-4xl font-display text-4xl font-extrabold leading-[1.04] text-primary-foreground sm:text-6xl">
              Trusted relationships. Recognized work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-primary-foreground/75">
              Permanent partnerships with real estate and development brands working across Pakistan.
            </p>
          </div>
        </section>

        <section className="section bg-card">
          <div className="container-px mx-auto max-w-7xl">
            <Reveal>
              <span className="eyebrow">Permanent Partners</span>
              <h2 className="mt-6 font-display text-3xl font-extrabold text-ink sm:text-5xl">
                Companies we work with.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {partners.map((partner, index) => (
                <Reveal key={partner.name} delay={index * 90}>
                  <article className="flex min-h-64 flex-col rounded-2xl border border-border bg-background p-8 shadow-card">
                    <div className="flex h-28 items-center justify-center rounded-xl border border-border bg-primary-foreground/95 p-5">
                      <SlotImg slotId={partner.slotId} src={partner.logo} alt={`${partner.name} logo`} className="h-full w-full object-contain" />
                    </div>
                    <Building2 className="mt-8 h-5 w-5 text-gold" />
                    <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">{partner.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{partner.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Recognition />
      </main>
      <Footer />
      <ADAssist />
    </div>
  );
}