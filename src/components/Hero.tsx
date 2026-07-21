'use client';

import { useEffect, useRef, useState } from 'react';
import TrialTrigger from './TrialTrigger';

const HERO_VIDEOS = [
  'https://videos.pexels.com/video-files/6765288/6765288-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/6263409/6263409-uhd_2560_1440_30fps.mp4',
  'https://videos.pexels.com/video-files/6263399/6263399-uhd_2560_1440_30fps.mp4',
  'https://videos.pexels.com/video-files/7045132/7045132-hd_1920_1080_30fps.mp4',
];

const CROSSFADE_DURATION_MS = 6000;
const CROSSFADE_EASING = 'cubic-bezier(0.45, 0, 0.55, 1)';
const PRELOAD_LEAD_MS = 1500;

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        const y = window.scrollY * 0.3;
        bgRef.current.style.transform = `translateY(${y}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const activeIndexRef = { current: 0 };
    let transitioning = false;
    let warmedNext = false;
    const cleanupFns: Array<() => void> = [];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === 0) {
        v.loop = prefersReducedMotion;
        v.play().catch(() => {});
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });

    if (prefersReducedMotion) return;

    // Never let the active video hit its own loop point while visible — instead,
    // start the crossfade far enough before its real end that it's fully faded
    // out (and paused) by the time it would otherwise jump back to frame 0.
    const warmupThresholdSec = (CROSSFADE_DURATION_MS + PRELOAD_LEAD_MS) / 1000;
    const swapThresholdSec = CROSSFADE_DURATION_MS / 1000;

    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      const onTimeUpdate = () => {
        if (cancelled || transitioning || activeIndexRef.current !== i) return;
        const duration = v.duration;
        if (!isFinite(duration) || duration <= 0) return;
        const remaining = duration - v.currentTime;
        const next = (i + 1) % HERO_VIDEOS.length;
        const nextVideo = videoRefs.current[next];

        if (!warmedNext && remaining <= warmupThresholdSec) {
          warmedNext = true;
          if (nextVideo) {
            nextVideo.currentTime = 0;
            nextVideo.play().catch(() => {});
          }
        }

        if (remaining <= swapThresholdSec) {
          transitioning = true;
          activeIndexRef.current = next;
          setActiveIndex(next);

          window.setTimeout(() => {
            if (cancelled) return;
            v.pause();
            v.currentTime = 0;
            transitioning = false;
            warmedNext = false;
          }, CROSSFADE_DURATION_MS);
        }
      };
      v.addEventListener('timeupdate', onTimeUpdate);
      cleanupFns.push(() => v.removeEventListener('timeupdate', onTimeUpdate));
    });

    return () => {
      cancelled = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-3.5rem)] flex flex-col justify-end pb-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-0 top-[-30%] parallax-bg"
        aria-hidden="true"
      >
        {HERO_VIDEOS.map((src, i) => (
          <video
            key={src}
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            src={src}
            muted
            playsInline
            preload={i === 0 ? 'auto' : 'none'}
            aria-hidden="true"
            style={{
              transitionDuration: `${CROSSFADE_DURATION_MS}ms`,
              transitionTimingFunction: CROSSFADE_EASING,
              willChange: 'opacity',
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity ${
              i === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          />
        ))}
        {/* Dark overlay — constant, heavy throughout to keep text legible during crossfades */}
        <div className="absolute inset-0 z-20 bg-[#09090B]/60" />
        <div className="absolute inset-0 z-20 bg-linear-to-b from-[#09090B]/40 via-[#09090B]/50 to-[#09090B]/85" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex-1" />

        <h1
          className="hero-heading font-display font-black uppercase leading-none text-white"
          style={{ fontSize: 'clamp(4.5rem, 14vw, 12rem)' }}
        >
          Apex MMA
        </h1>

        <p className="font-mono text-white uppercase tracking-[0.1em] md:tracking-[0.3em] mt-4 text-[0.6rem] md:text-xs leading-relaxed">
          Brazilian Jiu-Jitsu · Muay Thai · Wrestling · MMA Striking
        </p>

        <p className="font-sans text-white text-base md:text-lg leading-relaxed mt-8 max-w-xl">
          Professional instruction. No ego on the mats.<br />
          Structured curriculum for all levels.
        </p>

        <div className="flex items-baseline gap-6 mt-10 flex-wrap">
          <TrialTrigger variant="hero" label="CLAIM FREE TRIAL" />
          <span className="font-mono text-xs text-white">
            Your first class is free. No credit card.
          </span>
        </div>
      </div>
    </section>
  );
}
