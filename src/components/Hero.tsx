'use client';

import { useEffect, useRef, useState } from 'react';
import TrialTrigger from './TrialTrigger';
import { asset } from '@/lib/site';

const VIDEO_COUNT = 4;
type Variant = 'mobile' | 'desktop';

// Mobile gets a portrait 540x960 crop (~0.3–1.9 MB); desktop gets 1280x720.
const videoSrc = (i: number, variant: Variant) => asset(`/video/hero-${i + 1}-${variant}.mp4`);

const CROSSFADE_MS = 2000;
const CROSSFADE_EASING = 'cubic-bezier(0.45, 0, 0.55, 1)';
const PRELOAD_LEAD_MS = 2500;

/** iOS will only autoplay when `muted` is present as an attribute, which React doesn't reliably render. */
function prepareForAutoplay(v: HTMLVideoElement) {
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.setAttribute('muted', '');
  v.setAttribute('playsinline', '');
  v.setAttribute('webkit-playsinline', '');
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [variant, setVariant] = useState<Variant | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  // Pick the rendition once on mount. Portrait screens get the vertical cut.
  useEffect(() => {
    const portrait = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- depends on viewport, unknown at build time
    setVariant(portrait ? 'mobile' : 'desktop');
  }, []);

  // Subtle parallax on large, motion-tolerant screens only.
  useEffect(() => {
    const ok = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    if (!ok.matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (bgRef.current && window.scrollY < window.innerHeight * 1.2) {
          bgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.3}px, 0)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!variant) return;

    let cancelled = false;
    let active = 0;
    let transitioning = false;
    let warmedNext = false;
    let inView = true;
    const cleanups: Array<() => void> = [];
    const videos = videoRefs.current.filter((v): v is HTMLVideoElement => v !== null);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    videos.forEach(prepareForAutoplay);

    const first = videoRefs.current[0];
    if (!first) return;

    const tryPlay = (v: HTMLVideoElement) => {
      const p = v.play();
      if (p) p.catch(() => armGestureFallback());
    };

    // Low Power Mode / data saver can reject autoplay; the first touch or scroll counts as a gesture.
    let gestureArmed = false;
    const onGesture = () => {
      const v = videoRefs.current[active];
      if (v && v.paused && inView) tryPlay(v);
      disarm();
    };
    const gestureEvents = ['touchstart', 'pointerdown', 'scroll', 'keydown'] as const;
    function armGestureFallback() {
      if (gestureArmed || cancelled) return;
      gestureArmed = true;
      gestureEvents.forEach((e) => window.addEventListener(e, onGesture, { passive: true, once: true }));
    }
    function disarm() {
      gestureEvents.forEach((e) => window.removeEventListener(e, onGesture));
      gestureArmed = false;
    }
    cleanups.push(disarm);

    const onPlaying = () => setVideoReady(true);
    first.addEventListener('playing', onPlaying, { once: true });
    cleanups.push(() => first.removeEventListener('playing', onPlaying));

    first.loop = reducedMotion;
    first.preload = 'auto';
    tryPlay(first);

    // Pause when off-screen to save battery; resume on return.
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      const v = videoRefs.current[active];
      if (!v) return;
      if (inView) tryPlay(v);
      else v.pause();
    });
    if (sectionRef.current) io.observe(sectionRef.current);
    cleanups.push(() => io.disconnect());

    // iOS pauses background video when the tab is hidden and never resumes on its own.
    const onVisibility = () => {
      const v = videoRefs.current[active];
      if (document.visibilityState === 'visible' && inView && v?.paused) tryPlay(v);
    };
    document.addEventListener('visibilitychange', onVisibility);
    cleanups.push(() => document.removeEventListener('visibilitychange', onVisibility));

    if (!reducedMotion) {
      // Crossfade before each clip ends so no clip is ever seen jumping back to frame 0.
      const warmupSec = (CROSSFADE_MS + PRELOAD_LEAD_MS) / 1000;
      const swapSec = CROSSFADE_MS / 1000;

      videoRefs.current.forEach((v, i) => {
        if (!v) return;
        const onTimeUpdate = () => {
          if (cancelled || transitioning || active !== i) return;
          const remaining = v.duration - v.currentTime;
          if (!isFinite(remaining)) return;
          const next = (i + 1) % VIDEO_COUNT;
          const nextVideo = videoRefs.current[next];

          if (!warmedNext && remaining <= warmupSec && nextVideo) {
            warmedNext = true;
            nextVideo.preload = 'auto';
            nextVideo.currentTime = 0;
            tryPlay(nextVideo);
          }

          if (remaining <= swapSec) {
            transitioning = true;
            active = next;
            setActiveIndex(next);
            window.setTimeout(() => {
              if (cancelled) return;
              v.pause();
              v.currentTime = 0;
              transitioning = false;
              warmedNext = false;
            }, CROSSFADE_MS);
          }
        };
        // If the next clip never loaded, keep the current one going rather than fading to nothing.
        const onEnded = () => {
          if (active === i) {
            v.currentTime = 0;
            tryPlay(v);
          }
        };
        v.addEventListener('timeupdate', onTimeUpdate);
        v.addEventListener('ended', onEnded);
        cleanups.push(() => {
          v.removeEventListener('timeupdate', onTimeUpdate);
          v.removeEventListener('ended', onEnded);
        });
      });
    }

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [variant]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-svh flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-28 text-center"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 z-0 isolate parallax-bg" aria-hidden="true">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet={asset('/video/hero-poster-mobile.jpg')} />
          <img
            src={asset('/video/hero-poster-desktop.jpg')}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>

        <div className={`absolute inset-0 transition-opacity duration-700 ${videoReady ? 'opacity-100' : 'opacity-0'}`}>
          {Array.from({ length: VIDEO_COUNT }, (_, i) => (
            <video
              key={i}
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              src={variant ? videoSrc(i, variant) : undefined}
              muted
              playsInline
              autoPlay={i === 0}
              preload={i === 0 ? 'auto' : 'none'}
              disablePictureInPicture
              disableRemotePlayback
              tabIndex={-1}
              style={{
                transitionDuration: `${CROSSFADE_MS}ms`,
                transitionTimingFunction: CROSSFADE_EASING,
              }}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity ${
                i === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            />
          ))}
        </div>

        {/* Constant scrims keep text legible through every crossfade. */}
        <div className="absolute inset-0 z-20 bg-background/65" />
        <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(9,9,11,0.55)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 z-20 bg-linear-to-b from-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl">
        <p
          className="hero-fade font-mono text-[11px] sm:text-xs text-white/80 uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-6 inline-flex items-center gap-3 whitespace-nowrap"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="w-6 h-px bg-white/40" aria-hidden="true" />
          <span className="sm:hidden">Riverside, CA · Est. 2011</span>
          <span className="hidden sm:inline">Riverside, California · Est. 2011</span>
          <span className="w-6 h-px bg-white/40" aria-hidden="true" />
        </p>

        <h1
          className="hero-heading font-display font-black uppercase leading-[0.85] text-white"
          style={{ fontSize: 'clamp(4.5rem, 16vw, 12rem)' }}
        >
          Apex MMA
        </h1>

        <p
          className="hero-fade font-mono text-white uppercase tracking-[0.15em] sm:tracking-[0.3em] mt-6 text-[11px] sm:text-xs leading-relaxed"
          style={{ animationDelay: '0.25s' }}
        >
          Brazilian Jiu-Jitsu · Muay Thai
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>
          Wrestling · MMA Striking
        </p>

        <p
          className="hero-fade font-sans text-white/85 text-base sm:text-lg leading-relaxed mt-8 max-w-md"
          style={{ animationDelay: '0.4s' }}
        >
          Professional instruction. No ego on the mats.
          <br />
          Structured curriculum for all levels.
        </p>

        <div
          className="hero-fade flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-10 w-full sm:w-auto max-w-xs sm:max-w-none"
          style={{ animationDelay: '0.55s' }}
        >
          <TrialTrigger variant="hero" label="Claim Free Trial" />
          <a
            href="#schedule"
            className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-4 font-display font-black text-lg uppercase tracking-wide hover:border-white hover:bg-white/5 transition-colors"
          >
            View Schedule
          </a>
        </div>

        <p
          className="hero-fade font-mono text-[11px] sm:text-xs text-white/70 uppercase tracking-widest mt-5"
          style={{ animationDelay: '0.7s' }}
        >
          First class free · No credit card
        </p>
      </div>

      {/* Scroll cue */}
      <a
        href="#programs"
        aria-label="Scroll to programs"
        className="absolute z-10 bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="block w-px h-10 bg-white/20 overflow-hidden">
          <span className="scroll-cue block w-px h-full bg-white" />
        </span>
      </a>
    </section>
  );
}
