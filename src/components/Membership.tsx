import type { MembershipPlan } from '@/data/gym';
import TrialTrigger from './TrialTrigger';

export default function Membership({ plans }: { plans: MembershipPlan[] }) {
  return (
    <div className="border-y border-border bg-surface py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <h2 className="heading">What it costs</h2>
          <p className="lead">Month to month, no joining fee, cancel at the desk. Everyone starts with a free class.</p>
          <div className="mt-8">
            <TrialTrigger variant="hero" />
          </div>
          <p className="mt-6 text-[15px] text-muted">Family, student and first responder rates at the front desk.</p>
        </div>
        <ul>
          {plans.map((p) => (
            <li key={p.tier} className="grid gap-x-8 gap-y-3 border-t border-border-strong py-7 sm:grid-cols-[16rem_1fr]">
              <div>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-6xl font-black leading-none tabular-nums">{p.price}</span>
                  <span className="whitespace-nowrap text-muted">{p.period.replace('/', 'a ')}</span>
                </p>
              </div>
              <ul className="space-y-1.5 text-soft sm:pt-2">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
