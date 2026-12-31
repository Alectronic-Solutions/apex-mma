import type { GymFeature, GymLocation } from '@/data/gym';
import { PHONE_HREF } from '@/lib/site';

export default function Visit({ location, features }: { location: GymLocation; features: GymFeature[] }) {
  const address = `${location.street}, ${location.city}, ${location.state} ${location.postalCode}`;
  return (
    <div className="border-t border-border bg-surface py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="heading">Find the door</h2>
          <address className="mt-6 text-xl not-italic leading-relaxed">
            {location.street}
            <br />
            {location.city}, {location.state} {location.postalCode}
          </address>
          <p className="mt-4 text-lg">
            <a href={PHONE_HREF} className="underline underline-offset-4">{location.phone}</a>
            <br />
            <a href={`mailto:${location.email}`} className="underline underline-offset-4">{location.email}</a>
          </p>
          <dl className="mt-8 max-w-sm">
            {location.hours.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 border-t border-border py-3">
                <dt>{row.days}</dt>
                <dd className="font-mono text-[15px] tabular-nums text-soft">{row.hours}</dd>
              </div>
            ))}
          </dl>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center border border-border-strong px-6 font-semibold hover:border-white"
          >
            Get directions
          </a>
        </div>
        <div id="facility" className="scroll-mt-20">
          <h3 className="font-display text-4xl font-black uppercase leading-none">What&rsquo;s inside</h3>
          <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.label} className="border-t border-border py-4">
                <dt className="font-semibold">{f.label}</dt>
                <dd className="mt-0.5 text-soft">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
