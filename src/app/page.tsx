import Navigation from '@/components/Navigation';
import CageWeek from '@/components/CageWeek';
import { OpeningVideo } from '@/components/OpeningVideo';
import TrialTrigger from '@/components/TrialTrigger';
import Programs from '@/components/Programs';
import ClassSchedule from '@/components/ClassSchedule';
import FirstClass from '@/components/FirstClass';
import Coaches from '@/components/Coaches';
import Membership from '@/components/Membership';
import FAQ from '@/components/FAQ';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';
import MobileCtaBar from '@/components/MobileCtaBar';
import { coaches, faq, features, location, membershipPlans, programs, schedule } from '@/data/gym';

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <section id="top" className="opening" aria-labelledby="hero-heading">
          <OpeningVideo />
          <div className="wrap opening-words">
            <h1 id="hero-heading" className="font-display text-[clamp(2.4rem,11.6vw,10.5rem)] font-black uppercase leading-[0.84]">
              <span className="block">Open seven days.</span> <span className="block">First class free.</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <TrialTrigger variant="hero" />
              <p className="max-w-[38ch] text-lg leading-relaxed">Jiu-jitsu, Muay Thai, wrestling and MMA in Redfield. Most people who start here have never done any of it.</p>
            </div>
          </div>
        </section>
        <div className="follow">
          <CageWeek />
        </div>
        <section id="programs" aria-label="Programs">
          <Programs programs={programs} coaches={coaches} />
        </section>
        <section id="schedule" aria-label="Class schedule">
          <ClassSchedule slots={schedule} coaches={coaches} />
        </section>
        <section id="beginners" aria-label="Your first class">
          <FirstClass />
        </section>
        <section id="membership" aria-label="Membership prices">
          <Membership plans={membershipPlans} />
        </section>
        <section id="coaches" aria-label="Coaches">
          <Coaches coaches={coaches} slots={schedule} />
        </section>
        <section id="faq" aria-label="Questions" className="border-t border-border">
          <FAQ items={faq} />
        </section>
        <section id="location" aria-label="Address and hours">
          <Visit location={location} features={features} />
        </section>
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
