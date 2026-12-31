import { useState } from 'react';
import { RITUALS, RitualItem } from './data/maisonData';
import { JournalStory } from './data/journalData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RitualsSection } from './components/RitualsSection';
import { SanctuarySection } from './components/SanctuarySection';
import { ExploreRoomsSection } from './components/ExploreRoomsSection';
import { SakinaExperienceSection } from './components/SakinaExperienceSection';
import { ApothecarySection } from './components/ApothecarySection';
import { JournalSection } from './components/JournalSection';
import { VisitFooter } from './components/VisitFooter';
import {
  BookingContext,
  ReservationDrawer,
  RitualDetailModal,
} from './components/ModalsAndDrawers';
import { JournalArticleModal } from './components/JournalArticleModal';
import { SakinaConcierge } from './components/SakinaConcierge';
import { GuestPortalSection } from './components/GuestPortalSection';

export default function App() {
  const [selectedRitual, setSelectedRitual] = useState<RitualItem | null>(null);
  const [activeStory, setActiveStory] = useState<JournalStory | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveRitualId, setReserveRitualId] = useState(RITUALS[0].id);
  const [bookingContext, setBookingContext] = useState<BookingContext | null>(null);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [conciergePrefill, setConciergePrefill] = useState<string | null>(null);

  const handleOpenReserve = (ritualId?: string, context?: BookingContext) => {
    if (ritualId) setReserveRitualId(ritualId);
    setBookingContext(context || null);
    setSelectedRitual(null);
    setReserveOpen(true);
  };

  const handleOpenConcierge = (prefill?: string) => {
    if (prefill) {
      setConciergePrefill(prefill);
    }
    setConciergeOpen(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header onReserveClick={() => handleOpenReserve()} />

      <main>
        <HeroSection onReserveClick={() => handleOpenReserve()} />

        <RitualsSection
          onSelectRitual={(ritual) => setSelectedRitual(ritual)}
          onQuickReserve={(ritualId) => handleOpenReserve(ritualId)}
        />

        <SanctuarySection />

        <ExploreRoomsSection
          onOpenBooking={(context) => handleOpenReserve(undefined, context)}
          onOpenConcierge={(prefill) => handleOpenConcierge(prefill)}
        />

        <GuestPortalSection
          onOpenConcierge={(prefill) => handleOpenConcierge(prefill)}
        />

        <SakinaExperienceSection
          onOpenStory={(story) => setActiveStory(story)}
          onOpenBooking={(ritualId, context) => handleOpenReserve(ritualId, context)}
        />

        <ApothecarySection />

        <JournalSection onOpenStory={(story) => setActiveStory(story)} />

        <VisitFooter onReserveClick={() => handleOpenReserve()} />
      </main>

      <RitualDetailModal
        ritual={selectedRitual}
        onClose={() => setSelectedRitual(null)}
        onReserve={(ritualId) => handleOpenReserve(ritualId)}
      />

      <JournalArticleModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onSelectStory={(story) => setActiveStory(story)}
      />

      <ReservationDrawer
        isOpen={reserveOpen}
        initialRitualId={reserveRitualId}
        bookingContext={bookingContext}
        onClearContext={() => setBookingContext(null)}
        onClose={() => setReserveOpen(false)}
      />

      <SakinaConcierge
        isOpen={conciergeOpen}
        prefillPrompt={conciergePrefill}
        onOpen={() => setConciergeOpen(true)}
        onClose={() => setConciergeOpen(false)}
        onClearPrefill={() => setConciergePrefill(null)}
        onOpenBooking={(ritualId, context) => handleOpenReserve(ritualId, context)}
        onOpenStory={(story) => setActiveStory(story)}
      />
    </div>
  );
}
