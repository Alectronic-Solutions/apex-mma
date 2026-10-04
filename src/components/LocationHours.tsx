import type { GymLocation } from '@/data/gym';
import { PHONE_HREF } from '@/lib/site';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

interface LocationHoursProps {
  location: GymLocation;
}

export default function LocationHours({ location }: LocationHoursProps) {
  const fullAddress = `${location.street}, ${location.city}, ${location.state} ${location.postalCode}`;
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
  const embedUrl = `https://maps.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`;

  return (
    <ScrollReveal className="py-20 md:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="reveal-item">
          <SectionHeader
            eyebrow="Find Us"
            title="Location & Hours"
            intro={`${location.parkingSpaces} free parking spaces on-site. Five minutes from the 91.`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border border border-border">
          <div className="reveal-item bg-surface px-6 py-10 flex flex-col items-center text-center">
            <p className="font-mono text-[11px] text-muted uppercase tracking-[0.25em]">Address</p>
            <address className="not-italic font-display font-black uppercase text-white text-2xl leading-tight mt-3">
              {location.street}
              <br />
              {location.city}, {location.state} {location.postalCode}
            </address>

            <div className="w-8 h-px bg-border-strong my-6" />

            <a href={PHONE_HREF} className="font-mono text-base text-white hover:text-accent transition-colors py-1">
              {location.phone}
            </a>
            <a
              href={`mailto:${location.email}`}
              className="font-mono text-sm text-muted hover:text-white transition-colors py-1"
            >
              {location.email}
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full max-w-xs border border-border-strong py-3 font-mono text-xs text-white uppercase tracking-widest hover:border-white transition-colors"
            >
              Get Directions →
            </a>
          </div>

          <div className="reveal-item bg-surface px-6 py-10 flex flex-col items-center text-center" style={{ transitionDelay: '120ms' }}>
            <p className="font-mono text-[11px] text-muted uppercase tracking-[0.25em]">Opening Hours</p>
            <dl className="w-full max-w-xs mt-5">
              {location.hours.map((row) => (
                <div key={row.days} className="flex justify-between items-center gap-4 border-b border-border py-4 last:border-0">
                  <dt className="font-mono text-xs text-muted uppercase tracking-wider">{row.days}</dt>
                  <dd className="font-mono text-sm text-white tabular-nums">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="font-mono text-[11px] text-muted uppercase tracking-widest mt-6 leading-relaxed">
              Front desk opens 30 min before the first class.
            </p>
          </div>

          <div className="reveal-item bg-surface relative min-h-72 lg:min-h-0" style={{ transitionDelay: '240ms' }}>
            <iframe
              title={`Map showing Apex MMA at ${fullAddress}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full border-0 grayscale invert-[0.92] hue-rotate-180 contrast-[0.9]"
            />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
