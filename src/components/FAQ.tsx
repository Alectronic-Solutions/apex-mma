'use client';

import type { FAQItem } from '@/data/gym';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site';
import SectionHeader from './SectionHeader';

interface FAQProps {
  items: FAQItem[];
}

const reveal = (visible: boolean, delay: number) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'none' : 'translateY(24px)',
  transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
});

export default function FAQ({ items }: FAQProps) {
  const { ref, visible } = useScrollReveal(0.05);

  return (
    <div ref={ref} className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 bg-surface/40 border-y border-border">
      <div className="max-w-3xl mx-auto">
        <div style={reveal(visible, 0)}>
          <SectionHeader eyebrow="FAQ" title="Frequently Asked" intro="Straight answers to what new students ask most." />
        </div>

        <div className="border-t border-border">
          {items.map((item, i) => (
            <details key={item.id} className="faq-item group border-b border-border" style={reveal(visible, 80 + i * 50)}>
              <summary className="flex items-center justify-between gap-6 py-5 md:py-6 cursor-pointer list-none select-none">
                <span className="font-display font-black uppercase text-lg md:text-xl text-white leading-tight group-hover:text-white/80 transition-colors">
                  {item.question}
                </span>
                <span
                  className="faq-icon shrink-0 w-8 h-8 border border-border-strong flex items-center justify-center font-mono text-lg text-muted group-open:text-white group-open:border-white"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-12 font-sans text-base text-muted leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>

        <p className="font-mono text-xs text-muted uppercase tracking-widest text-center mt-10" style={reveal(visible, 500)}>
          Something else?{' '}
          <a href={PHONE_HREF} className="text-white underline underline-offset-4 decoration-border-strong hover:decoration-white">
            Call {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </div>
  );
}
