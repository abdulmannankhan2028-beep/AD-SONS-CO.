import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, MessageCircle } from "lucide-react";
import heroImgAsset from "@/assets/asif-raza-office-hero.webp";
import { waLink } from "@/lib/contact";
const heroFallback = heroImgAsset;

// Keep the established office portrait as the homepage hero image.
// Commercial project photography is featured in the portfolio below.

const marquee = [
  "SQ 99 Mall",
  "Zubaida Heights",
  "Pearl One",
  "Bahria Town Commercial",
  "Industrial Plant Rooms",
  "Marts & Retail Chains",
  "Office Towers",
  "DHA Lahore",
];

const Hero = () => {
  const heroImg = heroFallback;
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full items-center overflow-hidden bg-primary lg:min-h-[clamp(700px,100svh,960px)]"
    >
      <img
        src={heroImg}
        alt="Asif Raza of AD Sons & Co. at the company office"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="hero-image absolute inset-0 h-full w-full object-cover object-center"
        width={1080}
        height={807}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-lines opacity-15" />

      <div className="container-px relative z-10 mx-auto w-full max-w-7xl pb-28 pt-32 text-left text-primary-foreground lg:pb-24 lg:pt-32">
        <div className="max-w-[620px]">
          <div
            className="flex animate-fade-up items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/75"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="h-4 w-0.5 bg-gold" />
            MEP Solutions <span className="text-gold">·</span> Plumbing{" "}
            <span className="text-gold">·</span> Electrical <span className="text-gold">·</span>{" "}
            Mechanical
          </div>

          <h1
            className="mt-6 animate-fade-up font-display text-[clamp(1.875rem,8vw,2.25rem)] font-extrabold leading-[1.04] sm:text-5xl lg:text-[4.1rem]"
            style={{ animationDelay: "0.12s" }}
          >
            Plumbing-Led MEP Solutions for{" "}
            <span className="text-gradient-gold">Commercial &amp; Industrial Developments.</span>
          </h1>

          <p
            className="mt-6 max-w-[540px] animate-fade-up text-left [text-align:left] text-base font-light leading-relaxed text-primary-foreground/85 sm:text-lg"
            style={{ animationDelay: "0.22s" }}
          >
            Integrated plumbing, electrical and mechanical solutions for commercial plazas, shopping
            malls, office buildings, retail developments and industrial facilities. Our plumbing
            work runs through SQ 99 Mall, Zubaida Heights and Pearl One in Bahria Town Lahore.
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-col items-start gap-4 sm:flex-row"
            style={{ animationDelay: "0.3s" }}
          >
            <Button asChild variant="gold" size="lg">
              <a href="#projects">
                <Building2 className="h-5 w-5" />
                View Our Projects
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={waLink("Hi, I want to discuss a commercial/industrial MEP project.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Request a Site Visit
              </a>
            </Button>
          </div>

          <div
            className="mt-10 grid max-w-lg animate-fade-up grid-cols-3 gap-4 border-t border-white/15 pt-6"
            style={{ animationDelay: "0.38s" }}
          >
            {[
              { v: "40+", l: "Commercial projects" },
              { v: "25+ yrs", l: "Experience" },
              { v: "40+", l: "Landmark developments" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl font-extrabold text-primary-foreground sm:text-3xl">
                  {s.v}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-primary-foreground/60">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <a
            href="#services"
            className="mt-7 inline-flex animate-fade-up items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/60 transition-colors hover:text-gold"
            style={{ animationDelay: "0.46s" }}
          >
            Residential plumbing also available
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Projects marquee */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-primary/40 backdrop-blur-md">
        <div className="flex overflow-hidden py-3">
          <div className="flex w-max shrink-0 animate-marquee gap-10 pr-10">
            {[...marquee, ...marquee].map((m, i) => (
              <span
                key={i}
                className="flex items-center gap-3 whitespace-nowrap text-[11px] uppercase tracking-[0.28em] text-primary-foreground/60"
              >
                <span className="h-1 w-1 rounded-full bg-gold" />
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
