'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import TrialTrigger from './TrialTrigger';

const navLinks = [
  { label: 'Schedule', href: '#schedule' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Beginners', href: '#beginners' },
  { label: 'Membership', href: '#membership' },
  { label: 'FAQ', href: '#faq' },
];

export default function MobileNavToggle() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Portal target (document.body) only exists client-side; this flips true post-hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const close = () => {
    setOpen(false);
    toggleButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className={`md:hidden ${open ? 'relative z-90' : ''}`}>
      <button
        ref={toggleButtonRef}
        onClick={() => setOpen(!open)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        className={`relative flex flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer ${open ? 'z-90' : ''}`}
      >
        <span
          className={`block h-px w-full bg-[#FAFAFA] transition-transform duration-200 origin-center ${open ? 'translate-y-[6px] rotate-45' : ''}`}
        />
        <span
          className={`block h-px w-full bg-[#FAFAFA] transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
        />
        <span
          className={`block h-px w-full bg-[#FAFAFA] transition-transform duration-200 origin-center ${open ? '-translate-y-[6px] -rotate-45' : ''}`}
        />
      </button>

      {mounted &&
        createPortal(
          <div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className={`fixed inset-0 z-80 bg-[#09090B] flex-col p-6 pt-20 ${
              open ? 'flex' : 'hidden'
            }`}
          >
            <button
              ref={closeButtonRef}
              onClick={close}
              aria-label="Close menu"
              className="absolute top-6 right-6 flex flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer"
            >
              <span className="block h-px w-full bg-[#FAFAFA] rotate-45 translate-y-[3px]" />
              <span className="block h-px w-full bg-[#FAFAFA] -rotate-45 -translate-y-[3px]" />
            </button>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm text-[#A1A1AA] hover:text-white uppercase tracking-widest py-3 border-b border-[#27272A] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-8">
              <TrialTrigger variant="hero" label="CLAIM FREE TRIAL" />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
