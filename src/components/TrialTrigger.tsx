'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { Discipline } from '@/data/gym';

const FreeTrialModal = dynamic(() => import('./FreeTrialModal'));

type Variant = 'nav' | 'hero' | 'inline' | 'banner' | 'outline' | 'link';

interface TrialTriggerProps {
  variant: Variant;
  label?: string;
  /** Pre-selects the discipline and skips step 1 of the modal. */
  discipline?: Discipline;
  fullWidth?: boolean;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  nav: 'border border-accent text-accent px-4 py-2 text-xs font-mono uppercase tracking-widest hover:bg-accent hover:text-white',
  hero: 'bg-accent text-white px-8 py-4 font-display font-black text-lg uppercase tracking-wide hover:bg-accent-hover',
  inline: 'border border-border text-muted px-4 py-2 text-xs font-mono uppercase tracking-widest hover:border-accent hover:text-accent',
  banner: 'bg-accent text-white px-10 py-5 font-display font-black text-xl uppercase tracking-wide hover:bg-accent-hover',
  outline: 'border border-border-strong text-white px-8 py-4 font-display font-black text-lg uppercase tracking-wide hover:border-accent hover:text-accent',
  link: 'font-mono text-sm text-accent hover:underline underline-offset-4',
};

export default function TrialTrigger({
  variant,
  label = 'CLAIM FREE TRIAL',
  discipline,
  fullWidth = false,
  className = '',
}: TrialTriggerProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={`${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} inline-flex items-center justify-center text-center transition-colors cursor-pointer ${className}`}
      >
        {label}
      </button>
      {open && <FreeTrialModal onClose={handleClose} initialDiscipline={discipline} />}
    </>
  );
}
