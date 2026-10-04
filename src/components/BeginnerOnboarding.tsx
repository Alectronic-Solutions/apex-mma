import { onboardingSteps } from '@/data/gym';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import TrialTrigger from './TrialTrigger';

const iconProps = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
};

const stepIcons: Record<string, React.ReactNode> = {
  '01': (
    <svg {...iconProps}>
      <rect x="3" y="2" width="13" height="20" />
      <line x1="16" y1="12" x2="21" y2="12" />
      <polyline points="19 10 21 12 19 14" />
    </svg>
  ),
  '02': (
    <svg {...iconProps}>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-2a8 8 0 0116 0v2" />
    </svg>
  ),
  '03': (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="3" x2="12" y2="8" />
      <line x1="12" y1="16" x2="12" y2="21" />
      <line x1="3" y1="12" x2="8" y2="12" />
      <line x1="16" y1="12" x2="21" y2="12" />
    </svg>
  ),
  '04': (
    <svg {...iconProps}>
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  ),
};

export default function BeginnerOnboarding() {
  return (
    <ScrollReveal className="py-20 md:py-28 px-5 sm:px-8 lg:px-12" threshold={0.1}>
      <div className="max-w-7xl mx-auto">
        <div className="reveal-item">
          <SectionHeader
            eyebrow="Your First Class"
            title="What to Expect"
            intro="Four steps. No surprises. Nobody spars on day one."
          />
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {onboardingSteps.map((step, index) => (
            <li
              key={step.number}
              className="reveal-item group relative overflow-hidden bg-surface px-6 py-10 md:py-12 flex flex-col items-center text-center hover:bg-surface-raised transition-colors"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <span className="relative w-14 h-14 border border-border-strong flex items-center justify-center text-muted group-hover:text-white group-hover:border-white transition-colors">
                {stepIcons[step.number]}
              </span>

              <p className="relative font-mono text-[11px] text-muted uppercase tracking-[0.25em] mt-6">
                Step {step.number}
              </p>
              <h3 className="relative font-display font-black uppercase text-white text-3xl leading-none mt-2">
                {step.title}
              </h3>
              <p className="relative font-sans text-sm text-muted leading-relaxed mt-4 max-w-xs">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="reveal-item flex flex-col items-center mt-12 gap-4" style={{ transitionDelay: '480ms' }}>
          <TrialTrigger variant="hero" label="Book Your First Class" />
          <p className="font-mono text-[11px] text-muted uppercase tracking-widest">
            Shorts and a t-shirt. That&apos;s all you need.
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}
