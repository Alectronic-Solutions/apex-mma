import Link from 'next/link';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main" className="flex min-h-[80svh] flex-col items-start justify-center px-5 pb-20 pt-32 sm:px-8 lg:px-20">
        <h1 className="font-display text-6xl font-black uppercase leading-[0.95] sm:text-8xl">This page tapped out</h1>
        <p className="mt-6 max-w-md text-lg text-soft">The address is wrong or the page has moved. The timetable is still where you left it.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="inline-flex min-h-12 items-center border border-border-strong px-6 font-semibold hover:border-white">Home page</Link>
          <Link href="/#schedule" className="inline-flex min-h-12 items-center border border-border-strong px-6 font-semibold hover:border-white">This week&rsquo;s classes</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
