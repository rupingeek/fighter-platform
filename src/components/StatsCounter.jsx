import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Registered Fighters", value: 240, suffix: "+" },
  { label: "Verified Profiles", value: 160, suffix: "+" },
  { label: "Weight Divisions", value: 6, suffix: "" },
  { label: "States Covered", value: 12, suffix: "+" },
];

function useCountUp(target, start) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame;
    const duration = 1500;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return count;
}

function StatItem({ stat, start }) {
  const count = useCountUp(stat.value, start);
  return (
    <div>
      <p className="font-display text-4xl md:text-5xl text-accent">
        {count}
        {stat.suffix}
      </p>
      <p className="text-xs uppercase tracking-wide text-white/50 mt-2">
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsCounter() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-ink-light border-y border-white/10 py-14">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <StatItem key={s.label} stat={s} start={inView} />
        ))}
      </div>
    </section>
  );
}
