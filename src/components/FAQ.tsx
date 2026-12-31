import type { FAQItem } from '@/data/gym';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site';

export default function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
      <div>
        <h2 className="heading">Before you walk in</h2>
        <p className="lead">
          Something else on your mind?{' '}
          <a href={PHONE_HREF} className="whitespace-nowrap text-white underline underline-offset-4">
            Call {PHONE_DISPLAY}
          </a>
        </p>
      </div>
      <div className="border-t border-border">
        {items.map((item) => (
          <details key={item.id} className="faq-item group border-b border-border">
            <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-6 py-5">
              <span className="text-lg font-semibold leading-snug">{item.question}</span>
              <span aria-hidden className="faq-icon shrink-0 font-mono text-2xl leading-none text-muted">
                +
              </span>
            </summary>
            <p className="max-w-[64ch] pb-6 pr-8 leading-relaxed text-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
