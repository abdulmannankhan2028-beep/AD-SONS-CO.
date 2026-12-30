import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 40, suffix: "+", label: "Landmark Developments" },
  { value: 40, suffix: "+", label: "Commercial Projects" },
  { value: 25, suffix: "+ yrs", label: "Experience" },
  { value: 24, suffix: "/7", label: "Project Support" },
];

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return val;
}

const Counter = ({ stat, start }: { stat: (typeof stats)[number]; start: boolean }) => {
  const v = useCountUp(stat.value, start);
  return (
    <div className="text-center lg:text-left">
      <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink">
        {v.toLocaleString()}
        <span className="text-gradient-gold">{stat.suffix}</span>
      </div>
      <div className="mt-3 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-muted-foreground">
        {stat.label}
      </div>
    </div>
  );
};

const Counters = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setStart(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStart(true)),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-20 lg:py-24 bg-background border-y border-border">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 divide-y-0 lg:divide-x lg:divide-border">
          {stats.map((s, i) => (
            <div key={s.label} className={i > 0 ? "lg:pl-10" : ""}>
              <Counter stat={s} start={start} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Counters;
