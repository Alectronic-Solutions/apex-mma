import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import { DemoChat } from "@/components/DemoChat";
import { BASE_PATH } from "@/lib/seo";
import DemoNotice from "./DemoNotice";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/SampleBar';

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
  weight: ["700", "900"],
});

const title = "Apex MMA | Professional Martial Arts in Redfield, CA";
const description =
  "BJJ, Muay Thai, Wrestling, and MMA Striking in Redfield, CA. Structured curriculum for all levels. No ego. Free trial class.";

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  // Lets env(safe-area-inset-*) work for the mobile menu and sticky action bar.
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "martial arts Redfield",
    "BJJ Redfield",
    "Muay Thai classes",
    "MMA gym CA",
    "wrestling training",
    "beginner martial arts",
  ],
  alternates: {
    canonical: "/",
  },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  openGraph: {
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Two fighters sparring at Apex MMA, with the words Open seven days, first class free" }],
    title,
    description: "Professional martial arts training in Redfield, CA.",
    url: SITE_URL,
    siteName: "Apex MMA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    images: ["/og.jpg"],
    card: "summary_large_image",
    title,
    description: "Professional martial arts training in Redfield, CA.",
  },
};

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
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        <SampleBar />
        {children}
        <DemoNotice />
        <DemoChat
          site="apex-mma"
          name="Apex MMA"
          note="AI assistant for a fictional gym. It can make mistakes, and it cannot save your spot in a class."
          greeting="Hey. Never trained before, or looking for a class time? Ask me either way."
          starters={["I've never trained. Where do I start?", "What's on tonight?", "How much is a membership?"]}
          base={BASE_PATH}
          pages={{ "/#schedule": "the timetable", "/#membership": "the membership prices", "/#beginners": "the first class guide", "/#location": "the address and hours" }}
          theme={{
            "--chat-main": "#FAFAFA",
            "--chat-on-main": "#09090B",
            "--chat-paper": "#18181B",
            "--chat-card": "#2A2A2F",
            "--chat-ink": "#FAFAFA",
            "--chat-line": "rgb(250 250 250 / 0.28)",
            "--chat-radius": "2px",
            "--chat-font": "var(--font-geist-sans), system-ui, sans-serif",
            "--chat-head-font": "var(--font-geist-sans), system-ui, sans-serif",
            "--chat-lift": "4.6rem",
            "--chat-lift-tablet": "4.2rem",
          }}
        />
      </body>
    </html>
  );
}
