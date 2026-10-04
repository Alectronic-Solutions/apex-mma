'use client';

import type { Coach, Discipline, Program } from '@/data/gym';
import Image from 'next/image';
import { SCHEDULE_FILTER_EVENT, asset, scrollToElement } from '@/lib/site';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import TrialTrigger from './TrialTrigger';

interface ProgramsProps {
  programs: Program[];
  coaches: Coach[];
}

function showClasses(discipline: Discipline) {
  window.dispatchEvent(new CustomEvent<Discipline>(SCHEDULE_FILTER_EVENT, { detail: discipline }));
  scrollToElement(document.getElementById('schedule'));
}

export default function Programs({ programs, coaches }: ProgramsProps) {
  const coachName = Object.fromEntries(coaches.map((c) => [c.id, c.name]));

  return (
    <ScrollReveal className="py-20 md:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="reveal-item">
          <SectionHeader
            eyebrow="Programs"
            title="Four Disciplines"
            intro="Every program has a Fundamentals track for complete beginners. Train one, or combine them with Full Access."
          />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {programs.map((program, i) => (
            <li
              key={program.id}
              id={`program-${program.id}`}
              className="reveal-item group relative bg-surface flex flex-col overflow-hidden"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="relative aspect-3/2 overflow-hidden">
                <Image
                  src={asset(`/images/program-${program.id}.jpg`)}
                  alt={`${program.name} training`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-[filter,transform] duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-surface" aria-hidden="true" />
              </div>
              <div className="flex flex-col items-center text-center px-6 pb-10 pt-4 flex-1">
                <span
                  aria-hidden="true"
                  className="font-mono text-[11px] text-subtle tracking-[0.25em] mb-5 group-hover:text-white transition-colors"
                >
                  {String(i + 1).padStart(2, '0')} / {String(programs.length).padStart(2, '0')}
                </span>

                <p className="relative font-mono text-[11px] text-accent uppercase tracking-[0.25em]">
                  {program.tagline}
                </p>
                <h3 className="relative font-display font-black uppercase text-white text-3xl leading-none mt-3">
                  {program.name}
                </h3>

                <div className="w-8 h-px bg-border-strong my-6" />

                <p className="font-sans text-sm text-muted leading-relaxed">{program.summary}</p>

                <ul className="mt-6 space-y-2">
                  {program.details.map((d) => (
                    <li key={d} className="font-mono text-xs text-white/80">
                      {d}
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-[11px] text-muted uppercase tracking-widest mt-6">
                  Head coach · <span className="text-white">{coachName[program.coachId]}</span>
                </p>

                <div className="mt-auto pt-8 w-full flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => showClasses(program.discipline)}
                    className="w-full border border-border-strong text-white py-3 font-mono text-xs uppercase tracking-widest hover:border-white transition-colors cursor-pointer"
                  >
                    See Classes →
                  </button>
                  <TrialTrigger variant="inline" label="Try Free" discipline={program.discipline} fullWidth className="py-3" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}
