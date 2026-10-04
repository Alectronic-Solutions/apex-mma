'use client';

import { useEffect, useState } from 'react';
import type { ClassSlot, Coach, Discipline, ClassType, DayOfWeek } from '@/data/gym';
import { SCHEDULE_FILTER_EVENT, scrollToElement } from '@/lib/site';
import TrialTrigger from './TrialTrigger';
import SectionHeader from './SectionHeader';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface ClassScheduleProps {
  slots: ClassSlot[];
  coaches: Coach[];
}

const days: (DayOfWeek | 'All')[] = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const dayLabels: Record<string, string> = {
  All: 'All Days', Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed',
  Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun',
};
const disciplines: (Discipline | 'All')[] = ['All', 'BJJ', 'Muay Thai', 'Wrestling', 'MMA Striking'];
const disciplineLabels: Record<string, string> = { All: 'All Styles' };
const classTypes: (ClassType | 'All')[] = ['All', 'Fundamentals', 'All Levels', 'Sparring', 'Open Mat'];
const classTypeLabels: Record<string, string> = { All: 'All Types' };

const PAGE_SIZE = 6;

function FilterTabs<T extends string>({
  label,
  options,
  active,
  labels,
  onChange,
}: {
  label: string;
  options: T[];
  active: T;
  labels?: Record<string, string>;
  onChange: (v: T) => void;
}) {
  return (
    // w-max + mx-auto centers the rail when it fits; overflow-x-auto lets it scroll when it doesn't.
    <div className="overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
      <div role="group" aria-label={label} className="flex w-max mx-auto gap-1.5">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            aria-pressed={active === opt}
            className={`font-mono text-xs uppercase tracking-wider px-4 py-2.5 border whitespace-nowrap transition-colors cursor-pointer ${
              active === opt
                ? 'border-white bg-white text-background'
                : 'border-border text-muted hover:text-white hover:border-border-strong'
            }`}
          >
            {labels?.[opt] ?? opt}
          </button>
        ))}
      </div>
    </div>
  );
}

const reveal = (visible: boolean, delay: number) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'none' : 'translateY(24px)',
  transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
});

export default function ClassSchedule({ slots, coaches }: ClassScheduleProps) {
  const { ref, visible } = useScrollReveal(0.05);
  const [day, setDay] = useState<DayOfWeek | 'All'>('All');
  const [discipline, setDiscipline] = useState<Discipline | 'All'>('All');
  const [classType, setClassType] = useState<ClassType | 'All'>('All');
  const [page, setPage] = useState(0);

  // Programs cards pre-filter the timetable by discipline.
  useEffect(() => {
    const onFilter = (e: Event) => {
      const d = (e as CustomEvent<Discipline>).detail;
      setDiscipline(d);
      setDay('All');
      setClassType('All');
      setPage(0);
    };
    window.addEventListener(SCHEDULE_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(SCHEDULE_FILTER_EVENT, onFilter);
  }, []);

  const coachMap = Object.fromEntries(coaches.map((c) => [c.id, c]));

  const filtered = slots.filter((slot) => {
    if (day !== 'All' && slot.day !== day) return false;
    if (discipline !== 'All' && slot.discipline !== discipline) return false;
    if (classType !== 'All' && slot.classType !== classType) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const clampedPage = Math.min(page, Math.max(0, totalPages - 1));
  const paginated = filtered.slice(clampedPage * PAGE_SIZE, clampedPage * PAGE_SIZE + PAGE_SIZE);
  const isFiltered = day !== 'All' || discipline !== 'All' || classType !== 'All';

  const handleFilterChange = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setPage(0);
  };

  const resetFilters = () => {
    setDay('All');
    setDiscipline('All');
    setClassType('All');
    setPage(0);
  };

  const goToPage = (p: number) => {
    setPage(p);
    scrollToElement(document.getElementById('schedule-results'));
  };

  return (
    <div ref={ref} className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 bg-surface/40 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div style={reveal(visible, 0)}>
          <SectionHeader
            eyebrow="Schedule"
            title="Class Timetable"
            intro="Seven days a week. New students start in any Fundamentals class."
          />
        </div>

        <div className="flex flex-col gap-2.5 mb-8" style={reveal(visible, 100)}>
          <FilterTabs label="Filter by day" options={days} active={day} labels={dayLabels} onChange={handleFilterChange(setDay)} />
          <FilterTabs label="Filter by discipline" options={disciplines} active={discipline} labels={disciplineLabels} onChange={handleFilterChange(setDiscipline)} />
          <FilterTabs label="Filter by class type" options={classTypes} active={classType} labels={classTypeLabels} onChange={handleFilterChange(setClassType)} />
        </div>

        <div
          id="schedule-results"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-6 scroll-mt-24"
          aria-live="polite"
        >
          <p className="font-mono text-xs text-muted uppercase tracking-widest">
            {filtered.length} {filtered.length === 1 ? 'class' : 'classes'}
            {totalPages > 1 && <> · Page {clampedPage + 1} of {totalPages}</>}
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-mono text-xs text-white uppercase tracking-widest underline underline-offset-4 decoration-border-strong hover:decoration-white cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-border py-16 px-6 text-center">
            <p className="font-mono text-sm text-muted">No classes match this combination.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 font-mono text-xs text-white uppercase tracking-widest border border-border-strong px-4 py-2.5 hover:border-white transition-colors cursor-pointer"
            >
              Show all classes
            </button>
          </div>
        ) : (
          <>
            <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-border border border-border">
              {paginated.map((slot, i) => {
                const coach = coachMap[slot.instructorId];
                return (
                  <li
                    key={slot.id}
                    className="bg-surface px-6 py-8 flex flex-col items-center text-center"
                    style={reveal(visible, 150 + i * 50)}
                  >
                    <p className="font-mono text-[11px] text-muted uppercase tracking-[0.25em]">
                      {slot.day}
                    </p>
                    <p className="font-mono text-xs text-accent uppercase tracking-widest mt-3">
                      {slot.discipline}
                      <span className="text-muted"> · {slot.classType}</span>
                    </p>

                    <p className="font-display font-black uppercase text-white text-2xl leading-tight mt-2">
                      {coach?.name ?? slot.instructorId}
                    </p>

                    <div className="w-full flex items-center gap-4 my-5" aria-hidden="true">
                      <span className="flex-1 h-px bg-border" />
                      <span className="font-mono text-[10px] text-subtle uppercase tracking-widest">Round time</span>
                      <span className="flex-1 h-px bg-border" />
                    </div>

                    <p className="font-mono text-2xl text-white tabular-nums">
                      <span className="sr-only">From </span>
                      {slot.startTime}
                      <span className="text-subtle" aria-hidden="true"> — </span>
                      <span className="sr-only"> to </span>
                      {slot.endTime}
                    </p>

                    <div className="mt-6">
                      <TrialTrigger variant="inline" label="[ Book Trial ]" discipline={slot.discipline} />
                    </div>
                  </li>
                );
              })}
            </ul>

            {totalPages > 1 && (
              <nav aria-label="Schedule pages" className="flex items-center justify-center gap-1.5 sm:gap-2 mt-8">
                <button
                  type="button"
                  onClick={() => goToPage(Math.max(0, clampedPage - 1))}
                  disabled={clampedPage === 0}
                  aria-label="Previous page"
                  className="font-mono text-xs uppercase w-10 h-10 sm:h-11 sm:w-auto sm:px-4 border border-border text-muted hover:text-white hover:border-white transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ←<span className="hidden sm:inline"> Prev</span>
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToPage(i)}
                    aria-label={`Page ${i + 1}`}
                    aria-current={i === clampedPage ? 'page' : undefined}
                    className={`font-mono text-xs w-10 h-10 sm:w-11 sm:h-11 border transition-colors cursor-pointer ${
                      i === clampedPage
                        ? 'border-white bg-white text-background'
                        : 'border-border text-muted hover:text-white hover:border-white'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => goToPage(Math.min(totalPages - 1, clampedPage + 1))}
                  disabled={clampedPage === totalPages - 1}
                  aria-label="Next page"
                  className="font-mono text-xs uppercase w-10 h-10 sm:h-11 sm:w-auto sm:px-4 border border-border text-muted hover:text-white hover:border-white transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <span className="hidden sm:inline">Next </span>→
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}
