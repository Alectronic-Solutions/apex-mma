import type { GymFeature } from '@/data/gym';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

interface GymFeaturesProps {
  features: GymFeature[];
}

export default function GymFeatures({ features }: GymFeaturesProps) {
  return (
    <ScrollReveal className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 bg-surface/40 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="reveal-item">
          <SectionHeader
            eyebrow="The Facility"
            title="The Mat Is Clean"
            intro="3,500 square feet in Riverside's Industrial District. Built for training, cleaned like a clinic."
          />
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {features.map((feature, i) => (
            <li
              key={feature.label}
              className="reveal-item bg-background px-3 py-7 sm:px-6 sm:py-8 flex flex-col items-center text-center hover:bg-surface transition-colors"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="text-white">
                <polyline points="3,10.5 8,15.5 17,5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
              </svg>
              <p className="font-display font-black uppercase text-white text-base sm:text-xl leading-tight mt-4">
                {feature.label}
              </p>
              <p className="font-mono text-[11px] sm:text-xs text-muted mt-2 leading-relaxed max-w-60">{feature.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}
