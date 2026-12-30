import { AlertTriangle, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, waLink } from "@/lib/contact";
import Reveal from "./Reveal";

const issues = [
  "Burst Pipes",
  "Major Leakage",
  "Sewer Overflow",
  "Drain Blockage",
  "Geyser Failure",
  "No Water Pressure",
];

const Emergency = () => {
  return (
    <section className="relative py-16 lg:py-24 bg-muted/50">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-emergency text-destructive-foreground p-9 sm:p-14 shadow-red">
            <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_top_right,white_0%,transparent_55%)]" />
            <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-white/10 blur-3xl" />

            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur text-[11px] font-bold tracking-[0.22em] uppercase">
                  <AlertTriangle className="h-3.5 w-3.5 animate-pulse" />
                  24 / 7 Emergency Response
                </div>
                <h2 className="mt-6 font-display text-3xl sm:text-4xl lg:text-[3.4rem] font-extrabold leading-[1.02]">
                  Water where it
                  <br />
                  shouldn't be?
                </h2>
                <p className="mt-5 text-white/90 text-base sm:text-lg max-w-xl font-light leading-relaxed">
                  Our emergency crew is on standby across Lahore around the clock — nights, weekends
                  and public holidays included.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {issues.map((i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur text-xs sm:text-sm font-medium border border-white/25"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  asChild
                  size="xl"
                  className="bg-white text-destructive hover:bg-white/95 shadow-card"
                >
                  <a href={`tel:${PHONE}`}>
                    <Phone className="h-5 w-5" />
                    Call {PHONE}
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <a
                    href={waLink("EMERGENCY: I need urgent plumbing help at my building.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Emergency
                  </a>
                </Button>
                <p className="mt-2 text-center text-xs text-white/75 tracking-wide">
                  Average dispatch time: under 60 minutes
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Emergency;
