import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Accessibility | Apex MMA',
  description: 'How the Apex MMA website works with keyboards, screen readers and zoom, and who to tell when it does not.',
  alternates: {
    canonical: '/accessibility/',
  },
  openGraph: {
    images: ['/og.jpg'],
    title: 'Accessibility | Apex MMA',
    description: 'How the Apex MMA website works with keyboards, screen readers and zoom, and who to tell when it does not.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.jpg'],
    title: 'Accessibility | Apex MMA',
    description: 'How the Apex MMA website works with keyboards, screen readers and zoom, and who to tell when it does not.',
  },
};

const sections: LegalSection[] = [
  {
    title: "What we aim for",
    content: ["Anyone should be able to read the timetable and claim a free class on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet."],
  },
  {
    title: "How the site works",
    content: ["Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still."],
  },
  {
    title: "What still falls short",
    content: ["The day buttons change both the photo and the class list. The list is real text and is the part that matters. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it."],
  },
  {
    title: "Visiting us",
    content: ["Call before your first class and tell us what would help. Grappling can start from the knees or seated, and a coach will walk you through the room first."],
  },
  {
    title: "Tell us",
    content: ["If something on this site gets in your way, email info@apexmma.example or call (209) 555-0147. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it."],
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      intro="How this site works for everyone, and who to tell when it does not."
      sections={sections}
    />
  );
}
