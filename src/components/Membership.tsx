import type { MembershipPlan } from '@/data/gym';
import TrialTrigger from './TrialTrigger';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

interface MembershipProps {
  plans: MembershipPlan[];
}

export default function Membership({ plans }: MembershipProps) {
  return (
    <ScrollReveal className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 bg-surface/40 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="reveal-item">
          <SectionHeader
            eyebrow="Membership"
            title="Join the Gym"
            intro="Month-to-month. No lock-in contracts, no joining fee. Start with a free class."
          />
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border items-stretch">
          {plans.map((plan, i) => (
            <li
              key={plan.tier}
              className={`reveal-item relative flex flex-col items-center text-center px-6 py-10 md:px-8 ${
                plan.highlighted ? 'bg-[#1C0A0A] outline outline-accent -outline-offset-1 z-10' : 'bg-surface'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <p
                className={`font-mono text-[11px] uppercase tracking-[0.25em] h-4 ${
                  plan.highlighted ? 'text-accent' : 'text-muted'
                }`}
              >
                {plan.highlighted ? 'Most Popular' : plan.tier === 'trial' ? 'Start Here' : 'Focused'}
              </p>

              <h3 className="font-display font-black uppercase text-white text-3xl leading-none mt-4">{plan.name}</h3>

              <div className="mt-6 flex items-baseline justify-center gap-1.5">
                <span
                  className="font-display font-black text-white leading-none tabular-nums"
                  style={{ fontSize: 'clamp(3rem, 6vw, 4rem)' }}
                >
                  {plan.price}
                </span>
                <span className="font-mono text-sm text-subtle">{plan.period}</span>
              </div>

              <div className="w-full h-px bg-border my-8" />

              <ul className="space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="font-mono text-sm text-white/80 leading-snug">
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-10 w-full">
                <TrialTrigger
                  variant={plan.highlighted ? 'hero' : 'outline'}
                  label={plan.cta}
                  fullWidth
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="reveal-item font-mono text-[11px] text-muted uppercase tracking-widest text-center mt-8" style={{ transitionDelay: '360ms' }}>
          Family, student and first-responder rates available at the front desk.
        </p>
      </div>
    </ScrollReveal>
  );
}
