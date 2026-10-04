'use client';

import TrialTrigger from './TrialTrigger';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site';

const reveal = (visible: boolean, delay: number) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'none' : 'translateY(24px)',
  transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
});

export default function CtaBanner() {
  const { ref, visible } = useScrollReveal();

  return (
    <div ref={ref} className="relative overflow-hidden py-24 md:py-32 px-5 sm:px-8 text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-display font-black uppercase leading-none text-white/3 whitespace-nowrap"
        style={{ fontSize: 'clamp(8rem, 30vw, 26rem)' }}
      >
        Apex
      </span>

      <div className="relative max-w-3xl mx-auto flex flex-col items-center">
        <h2
          className="font-display font-black uppercase text-white leading-[0.9]"
          style={{ fontSize: 'clamp(3rem, 9vw, 6.5rem)', ...reveal(visible, 0) }}
        >
          Still Deciding?
        </h2>
        <p className="font-sans text-muted text-base md:text-lg mt-6 max-w-md" style={reveal(visible, 100)}>
          Your first class costs nothing. No credit card. No follow-up calls unless you ask.
        </p>
        <div className="mt-10 flex flex-col items-center gap-5 w-full sm:w-auto" style={reveal(visible, 200)}>
          <TrialTrigger variant="banner" label="Claim Free Trial" className="w-full max-w-xs sm:max-w-none sm:w-auto" />
          <a
            href={PHONE_HREF}
            className="font-mono text-xs text-muted uppercase tracking-widest hover:text-white transition-colors"
          >
            Or call the desk · <span className="text-white">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
