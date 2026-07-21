import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import { coaches, faq, onboardingSteps } from "@/data/gym";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const title = "Apex MMA | Professional Martial Arts — Riverside, CA";
const description =
  "BJJ, Muay Thai, Wrestling, and MMA Striking in Riverside, CA. Structured curriculum for all levels. No ego. Free trial class.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "martial arts Riverside",
    "BJJ Riverside",
    "Muay Thai classes",
    "MMA gym CA",
    "wrestling training",
    "beginner martial arts",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description: "Professional martial arts training in Riverside, CA.",
    url: SITE_URL,
    siteName: "Apex MMA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Professional martial arts training in Riverside, CA.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ExerciseGym", "SportsActivityLocation"],
  name: "Apex MMA",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  priceRange: "$0 - $199",
  telephone: "+19515550147",
  email: "info@apexmma.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "47 Industrial Avenue, Unit 4",
    addressLocality: "Riverside",
    addressRegion: "CA",
    postalCode: "92501",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.9806,
    longitude: -117.3755,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "06:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "15:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "10:00",
      closes: "15:30",
    },
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Changing Rooms",
      value: true,
    },
    { "@type": "LocationFeatureSpecification", name: "Showers", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Air Conditioning",
      value: true,
    },
  ],
  sport: [
    "Brazilian Jiu-Jitsu",
    "Muay Thai",
    "Wrestling",
    "Mixed Martial Arts",
  ],
  offers: {
    "@type": "Offer",
    name: "Free Trial Class",
    price: "0.00",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    description:
      "One free Fundamentals class for new members. No credit card required.",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const coachesJsonLd = coaches.map((coach) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: coach.name,
  jobTitle: coach.role,
  nationality: coach.nationality,
  worksFor: {
    "@type": "ExerciseGym",
    name: "Apex MMA",
    url: SITE_URL,
  },
  hasCredential: coach.credentials.map((credential) => ({
    "@type": "EducationalOccupationalCredential",
    name: credential,
  })),
  description: coach.bio,
}));

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "What to Expect on Your First Class at Apex MMA",
  description:
    "The four-step process new students go through on their first visit to Apex MMA.",
  step: onboardingSteps.map((step) => ({
    "@type": "HowToStep",
    position: Number(step.number),
    name: step.title,
    text: step.body,
  })),
};

const structuredData = [jsonLd, faqJsonLd, ...coachesJsonLd, howToJsonLd];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://videos.pexels.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://videos.pexels.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        {structuredData.map((data, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
          />
        ))}
        {children}
      </body>
    </html>
  );
}
