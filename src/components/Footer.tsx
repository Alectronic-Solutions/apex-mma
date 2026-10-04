import ApexLogo from './ApexLogo';
import BackToTopButton from './BackToTopButton';
import TrialTrigger from './TrialTrigger';
import { programs } from '@/data/gym';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, asset, homeHref, navLinks } from '@/lib/site';


function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const socials = [
  { label: 'Instagram', icon: <InstagramIcon /> },
  { label: 'YouTube', icon: <YoutubeIcon /> },
  { label: 'Facebook', icon: <FacebookIcon /> },
];

const headingClass = 'font-mono text-[11px] text-white uppercase tracking-[0.25em] mb-5';
const linkClass = 'font-mono text-sm text-muted hover:text-white transition-colors duration-200 inline-block py-1.5';

export default function Footer() {
  return (
    // Extra bottom padding on mobile clears the sticky action bar.
    <footer className="bg-surface border-t border-border pt-16 md:pt-20 pb-28 lg:pb-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 sm:gap-10 mb-16 text-center sm:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start">
            <a href={asset('/')} aria-label="Apex MMA — home">
              <ApexLogo size={36} />
            </a>
            <p className="font-sans text-sm text-muted mt-5 leading-relaxed max-w-xs">
              Brazilian Jiu-Jitsu, Muay Thai, Wrestling and MMA Striking in Riverside, California. Structured
              curriculum for all levels.
            </p>
            <div className="flex gap-2 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={`Apex MMA on ${s.label}`}
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted hover:text-white hover:border-white transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <nav aria-label="Programs">
            <p className={headingClass}>Train</p>
            <ul>
              {programs.map((p) => (
                <li key={p.id}>
                  <a href={homeHref(`program-${p.id}`)} className={linkClass}>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Navigate */}
          <nav aria-label="Footer">
            <p className={headingClass}>Navigate</p>
            <ul>
              <li>
                <a href={homeHref('beginners')} className={linkClass}>
                  First Class Guide
                </a>
              </li>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={homeHref(link.id)} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className={headingClass}>Visit</p>
            <address className="not-italic font-mono text-sm text-muted leading-relaxed">
              47 Industrial Avenue, Unit 4
              <br />
              Riverside, CA 92501
            </address>
            <ul className="mt-3">
              <li>
                <a href={PHONE_HREF} className={linkClass}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <TrialTrigger variant="nav" label="Book a Free Trial" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col lg:flex-row items-center lg:justify-between gap-5 text-center">
          <p className="font-mono text-xs text-muted">&copy; {new Date().getFullYear()} Apex MMA. All rights reserved.</p>

          <p className="font-mono text-xs text-subtle">
            Designed by{' '}
            <a
              href="https://alectronicsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-white transition-colors duration-200"
            >
              Alectronic Solutions
            </a>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href={asset('/privacy/')} className="font-mono text-xs text-muted hover:text-white transition-colors duration-200 py-1">
              Privacy Policy
            </a>
            <a href={asset('/terms/')} className="font-mono text-xs text-muted hover:text-white transition-colors duration-200 py-1">
              Terms of Use
            </a>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
