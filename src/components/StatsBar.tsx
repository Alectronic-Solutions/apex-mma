'use client';

import { useEffect, useRef, useState } from 'react';
import type { GymStat } from '@/data/gym';

interface StatsBarProps {
  stats: GymStat[];
}

function parseStatValue(value: string): { num: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseInt(match[1], 10), suffix: match[2] };
}

function AnimatedStat({ stat }: { stat: GymStat }) {
  const { num, suffix } = parseStatValue(stat.value);
  // Render the real value in static HTML; the count-up only runs once the stat scrolls into view.
  const [display, setDisplay] = useState(num);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * num));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [num]);

  return (
    <div ref={ref} className="bg-surface px-4 py-10 md:py-12 flex flex-col items-center text-center">
      <div
        className="font-display font-black text-white leading-none tabular-nums"
        style={{ fontSize: 'clamp(2.75rem, 6vw, 4rem)' }}
      >
        {display}
        {suffix}
      </div>
      <div className="h-px bg-border-strong w-8 my-4" />
      <div className="font-mono text-[11px] sm:text-xs text-muted uppercase tracking-widest leading-relaxed">
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <section aria-label="Apex MMA in numbers" className="bg-border border-y border-border">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px">
        {stats.map((stat) => (
          <AnimatedStat key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
