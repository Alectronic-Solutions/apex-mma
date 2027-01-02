'use client';

import { useEffect, useState } from 'react';
import TrialTrigger from './TrialTrigger';
import { PHONE_HREF } from '@/lib/site';

/** Thumb-reach call + trial bar on phones and tablets, shown once the cage is scrolled past. */
export default function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow((document.getElementById('programs')?.getBoundingClientRect().top ?? 0) < window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      role="region" aria-label="Quick contact" data-action-bar className={`lg:hidden fixed inset-x-0 bottom-0 z-30 bg-background/95 backdrop-blur-md border-t border-border px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-300 ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid grid-cols-[auto_1fr] gap-3 max-w-md mx-auto">
        <a
          href={PHONE_HREF}
          className="border border-border-strong px-5 flex items-center justify-center text-xs text-white"
        >
          Call
        </a>
        <TrialTrigger variant="hero" label="Claim my free class" fullWidth className="py-3.5! text-base!" />
      </div>
    </div>
  );
}
