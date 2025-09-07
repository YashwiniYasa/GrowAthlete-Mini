import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { ProblemVisionSection } from './components/ProblemVisionSection';
import { MissionSection } from './components/MissionSection';
import { UpcomingAthletesSection } from './components/upcomingAthletes';
import { UpcomingEventsSection } from './components/upcomingEvents';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { AthletesPage } from './components/Athletes';
import { EventsPage } from './components/Events';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'athletes' | 'events'>('home');
  const [scrollPos, setScrollPos] = useState(0);

  //navigate to athlete page and save scroll position
  const navigateToAthletes = () => {
    setScrollPos(window.scrollY);
    setCurrentPage('athletes');
  };

  //navigate to eventspage and save scroll position
  const navigateToEvents = () => {
    setScrollPos(window.scrollY);
    setCurrentPage('events');
  };

  //navigate back to Home page and restore scroll position
  const navigateToHome = () => {
    setCurrentPage('home');
    setTimeout(() => {
      window.scrollTo(0, scrollPos);
    }, 0);
  };
  if (currentPage === 'athletes') {
    return <AthletesPage onBack={navigateToHome} />;
  }
  if (currentPage === 'events') {
    return <EventsPage onBack={navigateToHome} />;
  }
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ProblemVisionSection />
        <MissionSection />
        <UpcomingAthletesSection onNavigateToAthletes={navigateToAthletes} />
        <UpcomingEventsSection onNavigateToEvents={navigateToEvents} />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
