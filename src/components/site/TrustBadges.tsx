import { Clock, Handshake, MapPin, Settings, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const badges = [
  { icon: ShieldCheck, label: "Landmark Project Experience" },
  { icon: Settings, label: "Plumbing-Led MEP Works" },
  { icon: Handshake, label: "Phased Project Delivery" },
  { icon: MapPin, label: "Bahria Town, Lahore" },
  { icon: Clock, label: "Ongoing Maintenance Support" },
];

const TrustBadges = () => {
  return (
    <section className="relative border-y border-border bg-primary-soft/70 py-7 lg:py-8">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-7 gap-x-6">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal
                key={b.label}
                delay={i * 70}
                className="flex items-center gap-3 justify-start lg:px-4 lg:border-r lg:border-border last:border-r-0"
              >
                <span className="w-11 h-11 rounded-full border border-gold/40 bg-gold-soft/60 text-gold flex items-center justify-center shrink-0">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[12px] font-semibold leading-snug text-ink">{b.label}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
