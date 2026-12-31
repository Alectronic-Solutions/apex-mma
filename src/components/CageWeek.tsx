'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { schedule, type DayOfWeek } from '@/data/gym';
import { clock } from '@/lib/time';
import { SceneFrames, type SceneHandle } from './SceneFrames';
import TrialTrigger from './TrialTrigger';

// The opening: an eight-sided cage. Seven sides carry the week's classes, the
// eighth is the free first class. Scrolling walks you around the outside, one
// side at a time, starting at today. The cage and the gym are rendered pictures
// (public/scenes/cage); the panels are HTML held in the same perspective.

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SIDES = 8;
const TRIAL = 7;
/** Pictures for the turn from one side to the next. All sides look alike, so they repeat. */
const SHOTS = 24;

/** Dwell on each side, then swing to the next. */
function dwell(x: number) {
  const whole = Math.floor(x);
  const t = Math.min(1, Math.max(0, (x - whole - 0.3) / 0.4));
  return whole + t * t * (3 - 2 * t);
}

export default function CageWeek() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLOListElement>(null);
  const cageRef = useRef<SceneHandle>(null);
  const startRef = useRef(0);
  const [today, setToday] = useState<number | null>(null);
  const [front, setFront] = useState(0);

  const turnTo = useCallback((to: number) => {
    // Panels and picture move in the same steps, so the words never slide on the vinyl.
    const shot = Math.round(to * SHOTS);
    const side = shot / SHOTS;
    cageRef.current?.to(shot, true);
    if (ringRef.current) ringRef.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${-45 * side}deg)`;
    setFront(((Math.round(side) % SIDES) + SIDES) % SIDES);
  }, []);

  /** How far the page has scrolled through the section, in sides (0 to 7), or null when it does not scroll. */
  const travel = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return null;
    const room = el.offsetHeight - window.innerHeight;
    return room > 200 ? { room, at: Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) } : null;
  }, []);

  useEffect(() => {
    const now = (new Date().getDay() + 6) % 7;
    startRef.current = now;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's weekday is only known in the browser
    setToday(now);
    let frame = 0;
    const draw = () => {
      frame = 0;
      const t = travel();
      turnTo(startRef.current + (t ? dwell(t.at * (SIDES - 1)) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [travel, turnTo]);

  const pick = (side: number) => {
    const t = travel();
    const steps = (side - startRef.current + SIDES) % SIDES;
    if (!t || !sectionRef.current) {
      startRef.current = side;
      turnTo(side);
      return;
    }
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (steps / (SIDES - 1)) * t.room + 1, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="top" className="cage-section" aria-label="This week at the gym">
      <div className="cage-stage">
        <div className="relative z-10 px-5 text-center">
          <h1 className="font-display font-black uppercase leading-[0.88] text-[clamp(2.9rem,7vw,6.6rem)]">
            <span className="block">Open seven days.</span> <span className="block">First class free.</span>
          </h1>
        </div>

        <div className="cage-view">
          <SceneFrames handle={cageRef} dir="cage" count={SHOTS} phoneStep={1} wrap width={1800} height={936} phone="(max-width: 699px)" className="cage-picture" />
          <ol ref={ringRef} className="cage-ring" style={{ transform: 'translateZ(calc(var(--r) * -1))' }}>
            {Array.from({ length: SIDES }, (_, side) => (
              <li key={side} className="cage-side" style={{ transform: `rotateY(${side * 45}deg) translateZ(var(--r))` }}>
                {side === TRIAL ? (
                  <div className="cage-banner cage-banner-trial">
                    <h2>Your first class</h2>
                    <p>
                      Any Fundamentals class, on us. Shorts and a t-shirt. Nobody spars on day one.
                    </p>
                  </div>
                ) : (
                  <div className="cage-banner">
                    <h2>
                      {DAYS[side]}
                      {today === side && <span> (today)</span>}
                    </h2>
                    <ul>
                      {schedule
                        .filter((s) => s.day === DAYS[side])
                        .map((s) => (
                          <li key={s.id}>
                            <time dateTime={s.startTime}>{clock(s.startTime)}</time>
                            <span>{s.discipline}</span>
                            <span>{s.classType}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="cage-controls">
          <div role="group" aria-label="Turn the cage to a day" className="flex justify-center">
            {DAYS.map((d, i) => (
              <button key={d} type="button" aria-pressed={front === i} onClick={() => pick(i)} className="cage-day">
                <span className="sr-only">{d}</span>
                <span aria-hidden>{d.slice(0, 3)}</span>
              </button>
            ))}
          </div>
          <TrialTrigger variant="hero" />
        </div>
      </div>
    </section>
  );
}
