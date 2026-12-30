import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "./Reveal";

const reviews = [
  {
    name: "Ahmed Khan",
    area: "Bahria Town, Lahore",
    rating: 5,
    text: "Exceptional service. The team arrived on time, fixed our burst pipe quickly, and the price was exactly what they quoted. Highly recommended.",
  },
  {
    name: "Fatima Sheikh",
    area: "DHA Phase 6",
    rating: 5,
    text: "Asif and his team installed our complete bathroom fittings beautifully. Very professional and tidy — they left the space cleaner than they found it.",
  },
  {
    name: "Bilal Ahmad",
    area: "Orchard Scheme",
    rating: 5,
    text: "Best plumber in Lahore, hands down. Sorted our drain blockage at midnight during an emergency. Genuinely 24/7.",
  },
  {
    name: "Sara Malik",
    area: "DHA Phase 5",
    rating: 5,
    text: "Honest pricing and quality work. Installed our geyser perfectly with proper safety checks. We won't call anyone else.",
  },
];

const Testimonials = () => {
  const [i, setI] = useState(0);
  const active = reviews[i] ?? reviews[0];
  const next = () => setI((p) => (p + 1) % reviews.length);
  const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    const t = setInterval(next, 6500);
    return () => clearInterval(t);
  }, []);

  if (!active) return null;

  return (
    <section className="section relative overflow-hidden bg-gradient-dark text-white">
      <div className="absolute inset-0 opacity-[0.16] bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--gold))_0%,transparent_55%)]" />
      <div className="relative container-px mx-auto max-w-5xl">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="eyebrow-dark">Testimonials</span>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold leading-[1.04]">
            What our clients <span className="text-gradient-gold">say.</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="relative mt-14">
          <div className="relative rounded-[2rem] border border-white/12 bg-white/[0.05] backdrop-blur-xl p-9 sm:p-14 overflow-hidden">
            <Quote className="absolute -top-4 -left-2 h-36 w-36 text-white/[0.06]" />
            <div key={i} className="animate-fade-in relative" aria-live="polite">
              <div className="flex justify-center mb-6">
                {[...Array(active.rating)].map((_, k) => (
                  <Star key={k} className="h-5 w-5 fill-star text-star" />
                ))}
              </div>
              <p className="text-center text-lg sm:text-2xl leading-relaxed font-light text-white/90">
                "{active.text}"
              </p>
              <div className="mt-9 text-center">
                <p className="font-display font-bold text-gold">{active.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">
                  {active.area}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={prev}
            className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 bg-white/10 backdrop-blur flex items-center justify-center hover:bg-gradient-gold hover:text-gold-foreground hover:border-transparent transition-all"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 bg-white/10 backdrop-blur flex items-center justify-center hover:bg-gradient-gold hover:text-gold-foreground hover:border-transparent transition-all"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Go to review ${k + 1}`}
                className="group grid h-8 min-w-8 place-items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${
                    k === i ? "w-10 bg-gradient-gold" : "w-2 bg-white/25"
                  }`}
                />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
