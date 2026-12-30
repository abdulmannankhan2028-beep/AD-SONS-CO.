import { ArrowRight, BadgeCheck, CircleDollarSign, Settings, Sparkles } from "lucide-react";
import whyChooseUsHouseAsset from "@/assets/why-us-team.webp";
import { Button } from "@/components/ui/button";
import Reveal from "./Reveal";
import ManagedImage from "./ManagedImage";
const whyChooseUsHouse = whyChooseUsHouseAsset;

const items = [
  {
    icon: BadgeCheck,
    title: "Experienced & Certified",
    text: "Skilled professionals you can trust.",
  },
  { icon: Settings, title: "Modern Equipment", text: "We use the latest tools and technology." },
  { icon: CircleDollarSign, title: "Transparent Pricing", text: "No hidden charges. Ever." },
  { icon: Sparkles, title: "Clean & Professional", text: "We respect your home and space." },
];

const WhyUs = () => (
  <section
    id="why"
    className="relative isolate min-h-[34rem] overflow-hidden border-y border-border bg-primary py-16 sm:py-20"
  >
    <ManagedImage
      slotId="why-us.background"
      fallback={whyChooseUsHouse}
      alt="Building with its plumbing system illuminated"
      width={1536}
      height={864}
      loading="lazy"
      className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
    />
    <div className="absolute inset-0 -z-10 bg-why-overlay" />

    <div className="container-px mx-auto grid min-h-[26rem] max-w-7xl items-center gap-12 lg:grid-cols-[0.82fr_1.12fr_0.86fr] lg:gap-8">
      <Reveal className="max-w-md">
        <span className="featured-kicker flex items-center gap-3 normal-case tracking-normal">
          <span className="h-0.5 w-8 bg-gold shadow-glow" />
          Why Choose Us
        </span>
        <h2 className="mt-5 font-display text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl">
          Plumbing First.
          <br />
          MEP Coordinated.
        </h2>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-primary-foreground/80">
          Plumbing is our flagship discipline, coordinated with electrical and mechanical services
          so commercial and industrial buildings get one accountable team for their building
          services.
        </p>
        <Button asChild variant="hero" size="lg" className="mt-7">
          <a href="#about">
            Learn More <ArrowRight />
          </a>
        </Button>
      </Reveal>

      <div className="hidden lg:block" aria-hidden="true" />

      <div className="grid gap-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 80}>
              <article className="flex min-h-20 items-center gap-4 rounded-full border border-gold/40 bg-primary/80 px-4 py-3 shadow-soft backdrop-blur-md transition-transform duration-300 hover:-translate-x-1 hover:border-gold">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold text-gold shadow-glow">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-primary-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-primary-foreground/70">{item.text}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyUs;
