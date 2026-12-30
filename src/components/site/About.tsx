import { BadgeCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import founderImgAsset from "@/assets/asif-raza-office-hero.webp";
import { OWNER, waLink, bookServiceMessage } from "@/lib/contact";
import Reveal from "./Reveal";
import PlaceholderImage from "./PlaceholderImage";

const timeline = [
  { year: "2014", text: "Asif Raza starts taking single household jobs across Bahria Town." },
  { year: "2018", text: "First full crew hired; commercial and restaurant contracts begin." },
  { year: "2021", text: "Expanded into DHA, Orchard and Lake City with a 24/7 emergency line." },
  { year: "Today", text: "2,400+ jobs delivered, with a written warranty on every single one." },
];

const About = () => {
  return (
    <section id="about" className="section bg-muted/50">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-start gap-12 md:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <Reveal className="relative w-72 justify-self-center sm:w-80 md:w-full md:max-w-[23rem] md:justify-self-start">
            <div className="absolute -inset-3 rounded-lg bg-gold-soft/30 blur-xl" />
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border bg-card shadow-card">
              <PlaceholderImage
                src={founderImgAsset}
                alt={`${OWNER}, Founder of AD Sons & Co.`}
                loading="lazy"
                width={800}
                height={800}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-md border border-gold/40 bg-primary/90 px-4 py-3 shadow-card backdrop-blur-md sm:inset-x-auto sm:right-4 sm:min-w-44">
                <p className="font-script text-2xl leading-none text-primary-foreground">{OWNER}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Founder
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.04]">
              A family business
              <br />
              built on <span className="text-gradient-gold">trust.</span>
            </h2>
            <div className="mt-7 h-px w-40 hairline" />
            <p className="mt-7 text-muted-foreground text-lg font-light leading-relaxed">
              AD Sons &amp; Co. was founded by{" "}
              <strong className="font-semibold text-ink">{OWNER}</strong> on one promise — honest
              plumbing work at a fair price. Today the company delivers plumbing-led MEP solutions
              for commercial and industrial buildings. A decade later, the same hands still check every job
              before we call it finished.
            </p>

            <ol className="mt-9 space-y-0 border-l border-border">
              {timeline.map((t) => (
                <li key={t.year} className="relative pl-7 pb-7 last:pb-0">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-gradient-gold" />
                  <p className="font-display text-sm font-bold tracking-[0.18em] uppercase text-gold">
                    {t.year}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t.text}</p>
                </li>
              ))}
            </ol>

            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {[
                "Residential — homes, apartments & villas",
                "Commercial — offices, restaurants & retail",
                "Industrial — factories & warehouses",
                "Free quotations & honest advice",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <BadgeCheck className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-ink-soft leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button asChild variant="whatsapp" size="lg">
                <a href={waLink(bookServiceMessage("a plumbing"))} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Talk to {OWNER.split(" ")[0]}
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
