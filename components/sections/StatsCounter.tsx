"use client";
import { useEffect, useRef, useState } from "react";

interface Stat { value: string; label: string; }

function Counter({ value }: { value: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const num = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[\d]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = Math.ceil(num / 40);
        const timer = setInterval(() => {
          start = Math.min(start + step, num);
          setDisplay(`${start}${suffix}`);
          if (start >= num) clearInterval(timer);
        }, 40);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [num, suffix]);

  return <div ref={ref} className="text-4xl font-black text-white">{display}</div>;
}

export default function StatsCounter({ stats }: { stats: Stat[] }) {
  return (
    <section className="py-14 bg-[#091d4d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <Counter value={s.value} />
              <div className="text-white/45 text-xs uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
