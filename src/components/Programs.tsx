'use client';

import Image from 'next/image';
import type { Coach, Discipline, Program } from '@/data/gym';
import { SCHEDULE_FILTER_EVENT, asset, scrollToElement } from '@/lib/site';
import TrialTrigger from './TrialTrigger';
import css from './alive.module.css';

function showClasses(discipline: Discipline) {
  window.dispatchEvent(new CustomEvent<Discipline>(SCHEDULE_FILTER_EVENT, { detail: discipline }));
  scrollToElement(document.getElementById('schedule'));
}

export default function Programs({ programs, coaches }: { programs: Program[]; coaches: Coach[] }) {
  const coachName = Object.fromEntries(coaches.map((c) => [c.id, c.name]));

  return (
    <div className="wrap py-20 md:py-28">
      <h2 className="heading">Pick a style, or train all four</h2>
      <p className="lead">Each one has a Fundamentals class for people who have never trained.</p>
      <ul className="mt-10 border-t border-border">
        {programs.map((p) => (
          <li
            key={p.id}
            id={`program-${p.id}`}
            className={`${css.row} grid gap-x-10 gap-y-5 border-b border-border py-7 md:grid-cols-[17rem_1fr] md:items-center lg:grid-cols-[20rem_1fr_17rem]`}
          >
            <div className="relative aspect-3/2 overflow-hidden md:max-lg:row-span-2 md:max-lg:aspect-4/5 md:max-lg:self-stretch">
              <div className={css.pan}>
              <Image
                src={asset(`/images/program-${p.id}.webp`)}
                alt={`${p.name} training`}
                fill
                sizes="(min-width: 768px) 320px, 100vw"
                className="object-cover grayscale"
              />
              </div>
            </div>
            <div className="md:max-lg:self-end">
              <h3 className="font-display text-4xl font-black uppercase leading-none lg:text-5xl">{p.name}</h3>
              <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-soft">{p.summary}</p>
            </div>
            <div className="md:max-lg:self-start text-[15px] leading-relaxed text-muted">
              <p>Coach: <span className="text-white">{coachName[p.coachId]}</span></p>
              {p.details.map((d) => (
                <p key={d}>{d}</p>
              ))}
              <div className="mt-3 flex flex-wrap gap-x-5">
                <TrialTrigger variant="inline" label={`Try ${p.discipline} free`} discipline={p.discipline} className="py-2" />
                <button
                  type="button"
                  onClick={() => showClasses(p.discipline)}
                  className="cursor-pointer py-2 text-sm font-semibold text-white underline underline-offset-4"
                >
                  See class times
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
