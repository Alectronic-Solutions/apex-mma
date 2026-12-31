'use client';

import { useEffect, useState } from 'react';
import type { ClassSlot, ClassType, Coach, DayOfWeek, Discipline } from '@/data/gym';
import { SCHEDULE_FILTER_EVENT } from '@/lib/site';
import { clock } from '@/lib/time';
import TrialTrigger from './TrialTrigger';

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DISCIPLINES: (Discipline | 'All')[] = ['All', 'BJJ', 'Muay Thai', 'Wrestling', 'MMA Striking'];
const TYPES: (ClassType | 'All')[] = ['All', 'Fundamentals', 'All Levels', 'Sparring', 'Open Mat'];

function Filter<T extends string>({ label, all, options, active, onChange }: { label: string; all: string; options: T[]; active: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={active === o}
          onClick={() => onChange(o)}
          className="min-h-11 cursor-pointer border border-border-strong px-4 text-[15px] text-soft transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-background"
        >
          {o === 'All' ? all : o}
        </button>
      ))}
    </div>
  );
}

export default function ClassSchedule({ slots, coaches }: { slots: ClassSlot[]; coaches: Coach[] }) {
  const [discipline, setDiscipline] = useState<Discipline | 'All'>('All');
  const [type, setType] = useState<ClassType | 'All'>('All');

  // Program rows pre-filter the timetable by discipline.
  useEffect(() => {
    const onFilter = (e: Event) => {
      setDiscipline((e as CustomEvent<Discipline>).detail);
      setType('All');
    };
    window.addEventListener(SCHEDULE_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(SCHEDULE_FILTER_EVENT, onFilter);
  }, []);

  const coachName = Object.fromEntries(coaches.map((c) => [c.id, c.name.split(' ')[0]]));
  const shown = slots.filter((s) => (discipline === 'All' || s.discipline === discipline) && (type === 'All' || s.classType === type));

  return (
    <div className="border-y border-border bg-surface py-20 md:py-28">
      <div className="wrap">
        <h2 className="heading">The full week</h2>
        <p className="lead">New here? Start in any Fundamentals class. Those are the ones you can try free.</p>
        <div className="mt-8 space-y-3">
          <Filter label="Filter by style" all="All styles" options={DISCIPLINES} active={discipline} onChange={setDiscipline} />
          <Filter label="Filter by class type" all="All types" options={TYPES} active={type} onChange={setType} />
        </div>
        <p aria-live="polite" className="mt-5 text-[15px] text-muted">
          {shown.length === 0 ? 'No classes match both. Try another type.' : `${shown.length} ${shown.length === 1 ? 'class' : 'classes'} a week`}
        </p>

        <div className="mt-6 grid gap-x-px gap-y-8 lg:grid-cols-7 lg:border lg:border-border lg:bg-border">
          {DAYS.map((day) => {
            const classes = shown.filter((s) => s.day === day);
            return (
              <div key={day} className={`bg-surface ${classes.length === 0 ? 'hidden lg:block' : ''}`}>
                <h3 className="font-display border-b border-border-strong pb-2 text-2xl font-black uppercase leading-none lg:px-3 lg:pt-4 lg:text-xl">{day}</h3>
                <ul>
                  {classes.map((s) => (
                    <li
                      key={s.id}
                      className="grid grid-cols-[5.6rem_1fr_auto] items-baseline gap-x-3 border-b border-border py-3 last:border-0 lg:block lg:px-3 lg:py-4"
                    >
                      <p className="font-mono text-[15px] tabular-nums text-white">
                        <time dateTime={s.startTime}>{clock(s.startTime)}</time>
                        <span className="sr-only lg:not-sr-only lg:block lg:text-sm lg:text-muted"> to {clock(s.endTime)}</span>
                      </p>
                      <p className="lg:mt-2">
                        <span className="block font-semibold leading-tight">{s.discipline}</span>
                        <span className="block text-sm text-muted">
                          {s.classType} with {coachName[s.instructorId]}
                        </span>
                      </p>
                      {s.classType === 'Fundamentals' && <TrialTrigger variant="inline" label="Try free" discipline={s.discipline} className="py-2" />}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
