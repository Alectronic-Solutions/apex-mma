'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ApexLogo from './ApexLogo';
import TrialTrigger from './TrialTrigger';
import { useInertBehind } from './useInertBehind';
import { programs } from '@/data/gym';
import { homeHref, navLinks, PHONE_DISPLAY, PHONE_HREF, scrollToElement } from '@/lib/site';

interface NavigationProps {
  /** False on secondary pages: links point back to home-page anchors and the bar is always solid. */
  onHome?: boolean;
}

const SPY_IDS = ['programs', ...navLinks.map((l) => l.id)];

function SectionLink({
  id,
  onHome,
  className,
  onClick,
  children,
  ...rest
}: {
  id: string;
  onHome: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <a href={onHome ? `#${id}` : homeHref(id)} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M1 3 L5 7 L9 3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Navigation({ onHome = true }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Solid bar once the page leaves the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy: highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    if (!onHome) return;
    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Leaving a section with nothing after it (the top of the page) clears the mark.
          if (entry.isIntersecting) setActiveId(entry.target.id);
          else setActiveId((current) => (current === entry.target.id ? null : current));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  // Desktop dropdown: close on outside click and Escape.
  useEffect(() => {
    if (!programsOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setProgramsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProgramsOpen(false);
        dropdownButtonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [programsOpen]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    setMobileProgramsOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  useInertBehind(menuOpen, () => [menuButtonRef.current?.closest('header'), menuPanelRef.current]);

  // Mobile menu: lock page scroll, close on Escape or when resized up to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu(true);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => desktop.matches && closeMenu();
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onChange);
    };
  }, [menuOpen, closeMenu]);

  // A menu link's jump runs only after the menu has closed and page scroll is unlocked;
  // starting a smooth scroll while the body is overflow:hidden can stop short on mobile.
  useEffect(() => {
    if (menuOpen || !pendingScroll) return;
    scrollToElement(document.getElementById(pendingScroll));
    history.pushState(null, '', `#${pendingScroll}`);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot hand-off from click to post-close scroll
    setPendingScroll(null);
  }, [menuOpen, pendingScroll]);

  const goFromMenu = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (onHome) {
      e.preventDefault();
      setPendingScroll(id);
    }
    closeMenu();
  };

  const openOnHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setProgramsOpen(true);
  };
  const closeOnHoverOut = () => {
    hoverTimer.current = setTimeout(() => setProgramsOpen(false), 120);
  };

  const solid = !onHome || scrolled || menuOpen;

  const desktopLinkClass = (id: string) =>
    `relative text-sm transition-colors py-2 ${
      activeId === id || !solid ? 'text-white' : 'text-muted hover:text-white'
    }`;

  return (
    <>
      <div className="sticky top-0 z-50 h-0">
      <header
        className={`absolute top-0 inset-x-0 h-16 transition-colors duration-300 ${
          solid ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto h-full px-4 sm:px-6 lg:px-12 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: call (mobile) / logo (desktop) */}
          <div className="flex items-center justify-start">
            <a
              href={PHONE_HREF}
              aria-label={`Call Apex MMA at ${PHONE_DISPLAY}`}
              className="lg:hidden w-11 h-11 -ml-2 flex items-center justify-center text-white hover:text-accent transition-colors"
            >
              <PhoneIcon />
            </a>
            <SectionLink id="top" onHome={onHome} aria-label="Apex MMA home" className="hidden lg:inline-flex">
              <ApexLogo size={30} />
            </SectionLink>
          </div>

          {/* Center: logo (mobile) / nav (desktop) */}
          <div className="flex items-center justify-center">
            <SectionLink
              id="top"
              onHome={onHome}
              aria-label="Apex MMA home"
              className="lg:hidden inline-flex"
              onClick={(e) => goFromMenu(e, 'top')}
            >
              <ApexLogo size={28} />
            </SectionLink>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={openOnHover}
                onMouseLeave={closeOnHoverOut}
              >
                <button
                  ref={dropdownButtonRef}
                  type="button"
                  aria-expanded={programsOpen}
                  aria-controls="programs-menu"
                  onClick={() => setProgramsOpen((o) => !o)}
                  className={`${desktopLinkClass('programs')} inline-flex items-center gap-2 cursor-pointer`}
                >
                  Programs
                  <Chevron open={programsOpen} />
                </button>

                {programsOpen && (
                  <div id="programs-menu" className="absolute left-1/2 -translate-x-1/2 top-full pt-4">
                    <div className="dropdown-in w-136 bg-surface border border-border">
                      <ul className="grid grid-cols-2 gap-px bg-border">
                        {programs.map((p) => (
                          <li key={p.id} className="bg-surface">
                            <SectionLink
                              id={`program-${p.id}`}
                              onHome={onHome}
                              onClick={() => setProgramsOpen(false)}
                              className="group block p-5 h-full hover:bg-surface-raised transition-colors"
                            >
                              <span className="block font-display font-black uppercase text-lg text-white leading-tight group-hover:text-accent transition-colors">
                                {p.name}
                              </span>
                              <span className="block text-sm text-muted mt-1">
                                {p.tagline}
                              </span>
                            </SectionLink>
                          </li>
                        ))}
                      </ul>
                      <SectionLink
                        id="beginners"
                        onHome={onHome}
                        onClick={() => setProgramsOpen(false)}
                        className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 text-xs text-muted hover:text-white transition-colors"
                      >
                        <span>New here? What to expect on day one</span>
                      </SectionLink>
                    </div>
                  </div>
                )}
              </div>

              {navLinks.map((link) => (
                <SectionLink
                  key={link.id}
                  id={link.id}
                  onHome={onHome}
                  className={desktopLinkClass(link.id)}
                  aria-current={activeId === link.id ? 'true' : undefined}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-white transition-transform duration-300 origin-left ${
                      activeId === link.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </SectionLink>
              ))}
            </nav>
          </div>

          {/* Right: menu toggle (mobile) / CTA (desktop) */}
          <div className="flex items-center justify-end">
            <div className="hidden lg:block">
              <TrialTrigger variant="nav" label="Claim my free class" />
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={(e) => {
                // The bars above the header may still be showing, so the menu starts at the header's real bottom edge.
                document.documentElement.style.setProperty('--menu-top', `${e.currentTarget.closest('header')?.getBoundingClientRect().bottom ?? 0}px`);
                if (menuOpen) closeMenu();
                else setMenuOpen(true);
              }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            >
              <span
                className={`block h-[1.5px] w-6 bg-white transition-transform duration-200 ${
                  menuOpen ? 'translate-y-[7.5px] rotate-45' : ''
                }`}
              />
              <span className={`block h-[1.5px] w-6 bg-white transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span
                className={`block h-[1.5px] w-6 bg-white transition-transform duration-200 ${
                  menuOpen ? 'translate-y-[-7.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>
      </div>

      {/* Mobile dropdown: sibling of <header> because its backdrop-filter would trap fixed children. */}
      {menuOpen && (
        <div ref={menuPanelRef} className="lg:hidden fixed inset-x-0 top-[var(--menu-top,4rem)] bottom-0 z-40">
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => closeMenu()}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-default"
          />
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="dropdown-in relative bg-background border-b border-border max-h-full overflow-y-auto overscroll-contain"
          >
            <ul className="px-6 text-center">
              <li className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={mobileProgramsOpen}
                  aria-controls="mobile-programs"
                  onClick={() => setMobileProgramsOpen((o) => !o)}
                  className="w-full flex items-center justify-center gap-3 py-4 font-display font-black uppercase text-2xl text-white cursor-pointer"
                >
                  Programs
                  <Chevron open={mobileProgramsOpen} />
                </button>
                {mobileProgramsOpen && (
                  <ul id="mobile-programs" className="dropdown-in grid grid-cols-2 gap-px bg-border border border-border mb-4">
                    {programs.map((p) => (
                      <li key={p.id} className="bg-surface">
                        <SectionLink
                          id={`program-${p.id}`}
                          onHome={onHome}
                          onClick={(e) => goFromMenu(e, `program-${p.id}`)}
                          className="block px-3 py-4 text-xs text-muted hover:text-white"
                        >
                          {p.discipline}
                        </SectionLink>
                      </li>
                    ))}
                    <li className="bg-surface col-span-2">
                      <SectionLink
                        id="beginners"
                        onHome={onHome}
                        onClick={(e) => goFromMenu(e, 'beginners')}
                        className="block px-3 py-4 text-xs text-muted hover:text-white"
                      >
                        New here? What to expect
                      </SectionLink>
                    </li>
                  </ul>
                )}
              </li>
              {navLinks.map((link) => (
                <li key={link.id} className="border-b border-border">
                  <SectionLink
                    id={link.id}
                    onHome={onHome}
                    onClick={(e) => goFromMenu(e, link.id)}
                    className={`block py-4 font-display font-black uppercase text-2xl transition-colors ${
                      activeId === link.id ? 'text-accent' : 'text-white hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
            </ul>

            <div className="px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] flex flex-col gap-3">
              <TrialTrigger variant="hero" label="Claim my free class" fullWidth />
              <a
                href={PHONE_HREF}
                className="w-full inline-flex items-center justify-center gap-2 border border-border-strong py-3.5 text-sm text-white hover:border-white transition-colors"
              >
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
              <p className="text-sm text-muted text-center mt-2">
                Open seven days. Monday to Friday, 6 am to 9 pm.
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
