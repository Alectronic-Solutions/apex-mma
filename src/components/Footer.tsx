import ApexLogo from './ApexLogo';
import BackToTopButton from './BackToTopButton';
import TrialTrigger from './TrialTrigger';
import { programs } from '@/data/gym';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, asset, homeHref, navLinks } from '@/lib/site';


const headingClass = 'text-base font-semibold text-white mb-3';
const linkClass = 'text-sm text-muted hover:text-white transition-colors duration-200 inline-block py-1.5';

export default function Footer() {
  return (
    // Extra bottom padding on mobile clears the sticky action bar.
    <footer className="bg-surface border-t border-border pt-16 md:pt-20 pb-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 sm:gap-10 mb-16 ">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <a href={asset('/')} aria-label="Apex MMA home">
              <ApexLogo size={36} />
            </a>
            <p className="font-sans text-sm text-muted mt-5 leading-relaxed max-w-xs">
              Brazilian Jiu-Jitsu, Muay Thai, Wrestling and MMA Striking in Redfield, California. Structured
              curriculum for all levels.
            </p>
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

          {/* Pages */}
          <nav aria-label="Footer">
            <p className={headingClass}>Pages</p>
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
            <address className="not-italic text-sm text-muted leading-relaxed">
              47 Industrial Avenue, Unit 4
              <br />
              Redfield, CA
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
              <TrialTrigger variant="nav" label="Claim my free class" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col lg:flex-row items-center lg:justify-between gap-5 text-center">
          <p className="text-xs text-muted">&copy; {new Date().getFullYear()} Apex MMA. All rights reserved.</p>

          <p className="text-xs text-muted">
            Designed by{' '}
            <a
              href="https://alectronicsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-white transition-colors duration-200"
            >
              Alectronic Solutions
            </a>
            . Gym photos:{' '}
            {[['Bruno Bueno', 'brunogobofoto'], ['Julia Larson', 'julia-larson'], ['KoolShooters', 'koolshooters'], ['Александр Романов', '12089103']].map(([name, user], i) => (
              <span key={user}>
                {i > 0 && ', '}
                <a href={/^\d+$/.test(user) ? `https://www.pexels.com/photo/${user}/` : `https://www.pexels.com/@${user}/`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">{name}</a>
              </span>
            ))}
            , Pexels
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href={asset('/privacy/')} className="text-xs text-muted hover:text-white transition-colors duration-200 py-1">
              Privacy Policy
            </a>
            <a href={asset('/terms/')} className="text-xs text-muted hover:text-white transition-colors duration-200 py-1">
              Terms of Use
            </a>
            <a href={asset('/accessibility/')} className="text-xs text-muted hover:text-white transition-colors duration-200 py-1">
              Accessibility
            </a>
            <button type="button" data-ask className="text-xs text-muted hover:text-white transition-colors duration-200 py-1">
              Ask a question
            </button>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
