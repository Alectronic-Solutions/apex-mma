import Navigation from '@/components/Navigation';
import CageWeek from '@/components/CageWeek';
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
        <CageWeek />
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
