import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import DemoNotice from "./DemoNotice";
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
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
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
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        {children}
        <DemoNotice />
      </body>
    </html>
  );
}
