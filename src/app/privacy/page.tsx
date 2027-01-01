import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | Apex MMA',
  description: 'Privacy Policy for Apex MMA, located in Riverside, CA.',
  alternates: {
    canonical: '/privacy/',
  },
  openGraph: {
    images: ['/og.jpg'],
    title: 'Privacy Policy | Apex MMA',
    description: 'Privacy Policy for Apex MMA, located in Riverside, CA.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.jpg'],
    title: 'Privacy Policy | Apex MMA',
    description: 'Privacy Policy for Apex MMA, located in Riverside, CA.',
  },
};

const sections: LegalSection[] = [
  {
    title: 'What we ask for',
    content: [
      'To book a free class: the style you picked, whether you have trained before, your name and your phone number.',
      'To join: an emergency contact, your date of birth, anything about your health a coach should know, and a signed waiver.',
    ],
  },
  {
    title: 'What we do with it',
    content: [
      'We call or text about your class, run your membership and keep you safe on the mat. We do not sell it, and we do not add you to a mailing list because you tried a class.',
    ],
  },
  {
    title: 'The chat',
    content: ['Questions you type into the chat go to an AI service so it can answer from this website. Please leave out anything private, health details included. Tell a coach in person instead.'],
  },
  {
    title: 'Cookies',
    content: ['This website sets no cookies and runs no ads or visitor tracking.'],
  },
  {
    title: 'Payments',
    content: ['Cards are handled by a payment company. We see that you paid, never your card number.'],
  },
  {
    title: 'How long we keep it',
    content: ['Trial requests are deleted after a year. Member records and waivers are kept for three years after you leave.'],
  },
  {
    title: 'Under 18',
    content: ['A parent or guardian fills in the forms, signs the waiver and can ask to see or delete what we hold.'],
  },
  {
    title: 'See it or delete it',
    content: ['Email info@apexmma.example or call (951) 555-0147. We answer within 30 days.'],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      intro="We need enough to book your class and keep you safe while you train. That is all we collect."
      sections={sections}
    />
  );
}
