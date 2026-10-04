import Image from 'next/image';
import type { Coach } from '@/data/gym';
import { asset } from '@/lib/site';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

// Self-hosted, from Unsplash (free license). Filenames follow the coach id.
const coachPhoto = (id: string) => asset(`/images/coach-${id}.jpg`);

interface CoachesProps {
  coaches: Coach[];
}

export default function Coaches({ coaches }: CoachesProps) {
  return (
    <ScrollReveal className="py-20 md:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="reveal-item">
          <SectionHeader
            eyebrow="Coaches"
            title="Coaching Staff"
            intro="World titles, verified lineage, and years of teaching beginners. Every class is run by one of these four."
          />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {coaches.map((coach, i) => (
            <li
              key={coach.id}
              className="reveal-item group bg-surface flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="aspect-4/3 sm:aspect-3/4 overflow-hidden relative">
                <Image
                  src={coachPhoto(coach.id)}
                  alt={`${coach.name}, ${coach.role} at Apex MMA`}
                  fill
                  className="object-cover object-[50%_25%] grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-[filter,transform] duration-700"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-surface" aria-hidden="true" />
              </div>

              <div className="px-6 pb-8 pt-2 flex flex-col items-center text-center flex-1">
                <p className="font-mono text-[11px] text-accent uppercase tracking-[0.2em]">{coach.role}</p>
                <h3 className="font-display font-black uppercase text-white text-3xl leading-none mt-2">
                  {coach.name}
                </h3>

                <dl className="grid grid-cols-2 gap-px bg-border border border-border w-full mt-6">
                  <div className="bg-background px-3 py-3">
                    <dt className="font-mono text-[10px] text-muted uppercase tracking-widest">Record</dt>
                    <dd className="font-mono text-sm text-white mt-1 tabular-nums">
                      {coach.record
                        ? `${coach.record.wins}–${coach.record.losses}${coach.record.draws > 0 ? `–${coach.record.draws}` : ''}`
                        : '—'}
                    </dd>
                  </div>
                  <div className="bg-background px-3 py-3">
                    <dt className="font-mono text-[10px] text-muted uppercase tracking-widest">
                      {coach.rank ? 'Rank' : 'Notes'}
                    </dt>
                    <dd className="font-mono text-sm text-white mt-1">{coach.rank ?? coach.record?.notes}</dd>
                  </div>
                </dl>

                {coach.lineage && coach.lineage.length > 0 && (
                  <p className="font-mono text-[11px] text-muted mt-4 leading-relaxed">
                    <span className="uppercase tracking-widest">Lineage </span>
                    {coach.lineage.join(' → ')}
                  </p>
                )}

                <ul className="mt-6 space-y-2 w-full">
                  {coach.credentials.map((cred) => (
                    <li key={cred} className="font-mono text-xs text-white/80 leading-relaxed">
                      {cred}
                    </li>
                  ))}
                </ul>

                <div className="w-8 h-px bg-border-strong my-6" />

                <p className="font-sans text-sm text-muted leading-relaxed">{coach.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}
