'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Testimonial } from '@/data/gym';
import SectionHeader from './SectionHeader';
import { asset } from '@/lib/site';

const avatar = (id: string) => asset(`/images/avatar-${id}.jpg`);

const AUTOPLAY_MS = 6000;
const SWIPE_PX = 40;

interface TestimonialsProps {
  testimonials: Testimonial[];
}

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M10 3 L5 8 L10 13' : 'M6 3 L11 8 L6 13'}
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [active, setActive] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = testimonials.length;
  const isPaused = hoverPaused || manualPaused;

  const go = (delta: number) => setActive((i) => (i + delta + count) % count);

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isPaused, count, active]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setHoverPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    setHoverPaused(false);
    if (start === null) return;
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
  };

  return (
    <section aria-labelledby="testimonials-heading" className="py-20 md:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader id="testimonials-heading" eyebrow="From the Mats" title="In Their Words" />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Member testimonials"
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocus={() => setHoverPaused(true)}
          onBlur={() => setHoverPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <span className="sr-only" aria-live="polite">
            {`Testimonial ${active + 1} of ${count}, from ${testimonials[active]?.name}`}
          </span>

          {/* All slides share one grid cell, so the box is always as tall as the longest quote. */}
          <div className="grid border border-border bg-surface">
            {testimonials.map((t, i) => (
              <figure
                key={t.id}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 flex flex-col items-center text-center px-6 py-12 sm:px-14 sm:py-14 transition-opacity duration-500 ${
                  i === active ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <span
                  className="font-display font-black text-white/15 leading-none select-none h-12"
                  aria-hidden="true"
                  style={{ fontSize: '6rem' }}
                >
                  &ldquo;
                </span>
                <blockquote className="font-sans text-lg sm:text-xl text-foreground leading-relaxed mt-2">
                  {t.quote}
                </blockquote>
                <figcaption className="flex flex-col items-center mt-8">
                  <Image
                    src={avatar(t.id)}
                    alt=""
                    width={56}
                    height={56}
                    className="grayscale object-cover w-14 h-14 border border-border-strong"
                  />
                  <span className="font-display font-black uppercase text-white text-xl mt-3">{t.name}</span>
                  <span className="font-mono text-[11px] text-muted uppercase tracking-widest mt-1">
                    {t.discipline} · {t.level} · {t.memberSince}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="w-11 h-11 border border-border text-muted hover:text-white hover:border-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Arrow dir="left" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  aria-current={i === active}
                  className="h-11 flex items-center cursor-pointer"
                >
                  <span
                    className={`block h-0.5 transition-all duration-300 ${i === active ? 'w-8 bg-white' : 'w-4 bg-border-strong'}`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="w-11 h-11 border border-border text-muted hover:text-white hover:border-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Arrow dir="right" />
            </button>
          </div>

          <div className="flex justify-center mt-3">
            <button
              type="button"
              onClick={() => setManualPaused((p) => !p)}
              aria-label={manualPaused ? 'Resume testimonial autoplay' : 'Pause testimonial autoplay'}
              className="font-mono text-[10px] text-muted hover:text-white uppercase tracking-widest py-2 cursor-pointer"
            >
              {manualPaused ? '▶ Play' : '❚❚ Pause'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
