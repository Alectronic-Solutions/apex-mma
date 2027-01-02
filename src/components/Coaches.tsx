import Image from 'next/image';
import type { ClassSlot, Coach } from '@/data/gym';
import { asset } from '@/lib/site';
import css from './alive.module.css';

/** The four coaches laid out like a tale of the tape, so each row lines up across all of them. */
export default function Coaches({ coaches, slots }: { coaches: Coach[]; slots: ClassSlot[] }) {
  return (
    <div className="wrap py-20 md:py-28">
      <h2 className="heading">Tale of the tape</h2>
      <p className="lead">Four coaches run every class on the timetable. These people and their records are made up for this concept site.</p>
      <ul className="tape mt-10">
        {coaches.map((c) => {
          const classes = slots.filter((s) => s.instructorId === c.id);
          return (
            <li key={c.id} className={`tape-coach ${css.coach}`}>
              <div className="relative aspect-4/5 overflow-hidden bg-surface">
                <div className={`${css.step} absolute inset-0`}>
                <Image
                  src={asset(`/images/coach-${c.id}.webp`)}
                  alt={`${c.name}, ${c.role}`}
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover object-[50%_25%] grayscale"
                />
                </div>
              </div>
              <div className="pt-4">
                <h3 className="font-display text-3xl font-black uppercase leading-[0.95]">{c.name}</h3>
                <p className="mt-1 text-[15px] text-muted">{c.role}</p>
              </div>
              <dl className="contents">
                <div className="tape-row">
                  <dt>Record</dt>
                  <dd className="font-mono text-2xl tabular-nums">{c.record ? `${c.record.wins}-${c.record.losses}` : 'None'}</dd>
                </div>
                <div className="tape-row">
                  <dt>Known for</dt>
                  <dd>{c.rank ?? c.record?.notes}</dd>
                </div>
                <div className="tape-row">
                  <dt>On the mat</dt>
                  <dd>{classes.length} classes a week</dd>
                </div>
              </dl>
              <p className="border-t border-border pt-4 leading-relaxed text-soft">{c.bio}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
