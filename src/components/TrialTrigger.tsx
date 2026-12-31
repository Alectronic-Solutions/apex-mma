'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { Discipline } from '@/data/gym';

const FreeTrialModal = dynamic(() => import('./FreeTrialModal'));

type Variant = 'nav' | 'hero' | 'inline' | 'outline';

interface TrialTriggerProps {
  variant: Variant;
  label?: string;
  /** Pre-selects the discipline and skips step 1 of the modal. */
  discipline?: Discipline;
  fullWidth?: boolean;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  nav: 'bg-accent-deep text-white px-4 min-h-10 text-sm font-semibold hover:bg-accent-hover',
  hero: 'bg-accent-deep text-white px-7 min-h-13 text-base font-semibold hover:bg-accent-hover',
  inline: 'text-accent text-sm font-semibold underline underline-offset-4 min-h-8 hover:text-white',
  outline: 'border border-border-strong text-white px-6 min-h-12 text-base font-semibold hover:border-white',
};

export default function TrialTrigger({
  variant,
  label = 'Claim my free class',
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
