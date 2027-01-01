'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { schedule, type DayOfWeek } from '@/data/gym';
import { clock } from '@/lib/time';
import type { Path } from '@/lib/photo-gl';
import { PhotoScene, type PhotoHandle } from './PhotoScene';
import TrialTrigger from './TrialTrigger';

// Under the opening film: four real photos from the cage to the bags. Scrolling moves through
// them and through the week, one day at a time, starting at today. The eighth stop
// is the free first class.

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SIDES = 8;
const TRIAL = 7;
const PHOTOS = 4;

const camera: Path = (i, p) => {
  const near = Math.min(1, Math.max(0, p * (PHOTOS - 1) - i + 0.5));
  return { z: 0.3 * near, zoom: 1.02 + 0.1 * near, x: 0.03 * (near - 0.5) };
};

/** Hold on each photo, then dissolve to the next. */
function dwell(x: number) {
  const whole = Math.floor(x);
  const t = Math.min(1, Math.max(0, (x - whole - 0.35) / 0.3));
  return whole + t * t * (3 - 2 * t);
}

export default function CageWeek() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<PhotoHandle>(null);
  const startRef = useRef(0);
  const [today, setToday] = useState<number | null>(null);
  const [front, setFront] = useState(0);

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
    setFront(now);
    let frame = 0;
    const draw = () => {
      frame = 0;
      const t = travel();
      if (!t) return;
      setFront((startRef.current + Math.round(t.at * (SIDES - 1))) % SIDES);
      sceneRef.current?.to(dwell(t.at * (PHOTOS - 1)), t.at);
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
  }, [travel]);

  const pick = (side: number) => {
    const t = travel();
    const steps = (side - startRef.current + SIDES) % SIDES;
    if (!t || !sectionRef.current) {
      setFront(side);
      return;
    }
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (steps / (SIDES - 1)) * t.room + 1, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="week" className="cage-section" aria-label="This week at the gym">
      <div className="cage-stage">
        <PhotoScene lazy handle={sceneRef} dir="gym" count={PHOTOS} path={camera} phone="(max-width: 699px)" atPhone={[0.5, 0.3]} className="cage-photo" />
        <div className="wrap cage-layout">
          <h2 className="font-display font-black uppercase leading-[0.88] text-[clamp(2.9rem,7.4vw,7.2rem)]">
            <span className="block">Your week</span> <span className="block">on the mats</span>
          </h2>

          <div>
            <ol className="cage-panels">
              {Array.from({ length: SIDES }, (_, side) => (
                <li key={side} data-front={front === side || undefined} className={side === TRIAL ? 'cage-banner cage-banner-trial' : 'cage-banner'}>
                  {side === TRIAL ? (
                    <>
                      <h3>Your first class</h3>
                      <p>Any Fundamentals class, on us. Shorts and a t-shirt. Nobody spars on day one.</p>
                    </>
                  ) : (
                    <>
                      <h3>
                        {DAYS[side]}
                        {today === side && <span> (today)</span>}
                      </h3>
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
                    </>
                  )}
                </li>
              ))}
            </ol>
            <div role="group" aria-label="Show a day" className="cage-days">
              {DAYS.map((d, i) => (
                <button key={d} type="button" aria-pressed={front === i} onClick={() => pick(i)} className="cage-day">
                  <span className="sr-only">{d}</span>
                  <span aria-hidden>{d.slice(0, 3)}</span>
                </button>
              ))}
            </div>
            <TrialTrigger variant="hero" fullWidth className="cage-trial mt-3" />
          </div>
        </div>
      </div>
    </section>
  );
}
