import { BASE_PATH } from './seo';

export const PHONE_DISPLAY = '(209) 555-0147';
export const PHONE_HREF = 'tel:+12095550147';
export const EMAIL = 'info@apexmma.example';

export interface NavLink {
  label: string;
  id: string;
}

/** Primary section links. `id` is the section anchor on the home page. */
export const navLinks: NavLink[] = [
  { label: 'Schedule', id: 'schedule' },
  { label: 'Coaches', id: 'coaches' },
  { label: 'Membership', id: 'membership' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'location' },
];

/** Event the schedule listens for so other sections can pre-filter it. */
export const SCHEDULE_FILTER_EVENT = 'apex:filter-schedule';

export const asset = (path: string) => `${BASE_PATH}${path}`;

/**
 * Home-page section URL usable from any page. Plain anchors are used instead of next/link because
 * Next 16's static export writes RSC payloads at paths its client router doesn't request.
 */
export const homeHref = (id: string) => asset(`/#${id}`);

/** Scroll an element under the fixed header, animating only when the user allows motion. */
export function scrollToElement(el: Element | null) {
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
