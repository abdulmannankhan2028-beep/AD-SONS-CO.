import { useState } from "react";
import before1Asset from "@/assets/results-kitchen-before.webp";
import after1Asset from "@/assets/results-kitchen-after.webp";
import before2Asset from "@/assets/results-bathroom-before.webp";
import after2Asset from "@/assets/results-bathroom-after.webp";
import ManagedImage from "./ManagedImage";
const before1 = before1Asset;
const after1 = after1Asset;
const before2 = before2Asset;
const after2 = after2Asset;

const items = [
  { before: before1, after: after1, beforeSlot: "results.kitchen.before", afterSlot: "results.kitchen.after", title: "Kitchen Sink Restoration" },
  { before: before2, after: after2, beforeSlot: "results.bathroom.before", afterSlot: "results.bathroom.after", title: "Full Bathroom Renovation" },
];

const Comparison = ({ before, after, beforeSlot, afterSlot, title }: { before: string; after: string; beforeSlot: string; afterSlot: string; title: string }) => {
  const [pos, setPos] = useState(50);
  return (
    <div className="space-y-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-card border border-border select-none">
        <ManagedImage
          slotId={afterSlot}
          fallback={after}
          alt={`${title} after`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <ManagedImage
            slotId={beforeSlot}
            fallback={before}
            alt={`${title} before`}
            loading="lazy"
            className="absolute inset-0 h-full object-cover"
            style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-gold shadow-glow pointer-events-none"
          style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-gradient-gold ring-4 ring-background/70 shadow-glow flex items-center justify-center">
            <span className="text-gold-foreground font-bold text-sm">↔</span>
          </div>
        </div>
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ink/80 text-background backdrop-blur text-[10px] font-bold tracking-widest uppercase">
          Before
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold tracking-widest uppercase">
          After
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label={`${title} comparison slider`}
        />
      </div>
      <p className="text-center text-sm font-semibold text-ink">{title}</p>
    </div>
  );
};

const Gallery = () => {
  return (
    <section id="projects" className="section bg-background">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">Before & After</span>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            Real Work, Real Results
          </h2>
          <p className="mt-4 text-muted-foreground">Drag the slider to see the transformation.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {items.map((it) => (
            <Comparison key={it.title} {...it} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
