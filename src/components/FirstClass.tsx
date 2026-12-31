import { onboardingSteps } from '@/data/gym';
import TrialTrigger from './TrialTrigger';

export default function FirstClass() {
  return (
    <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
      <div>
        <h2 className="heading">Your first hour here</h2>
        <p className="lead">No tryout, no fitness test, and nobody spars on day one.</p>
        <div className="mt-8">
          <TrialTrigger variant="hero" />
        </div>
      </div>
      <ol className="border-l-2 border-white">
        {onboardingSteps.map((s) => (
          <li key={s.title} className="relative pb-9 pl-7 last:pb-0">
            <span aria-hidden className="absolute -left-[9px] top-1.5 h-4 w-4 bg-white" />
            <p className="font-mono text-[15px] text-muted">{s.when}</p>
            <h3 className="font-display mt-1 text-3xl font-black uppercase leading-none">{s.title}</h3>
            <p className="mt-2 max-w-[56ch] text-lg leading-relaxed text-soft">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
