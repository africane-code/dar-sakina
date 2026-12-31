import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  Clock,
  Compass,
  MapPin,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  GUEST_STAY,
  INITIAL_ITINERARY,
  ItineraryDay,
  PORTAL_EXPERIENCES,
  PortalExperience,
} from '../data/guestPortalData';
import {
  EditorialImage,
  EightPointEmblem,
  Reveal,
  ZelligeDivider,
} from './GeometricMark';

type PortalView = 'all' | 'stay' | 'experiences' | 'itinerary';

const VIEW_TABS: { id: PortalView; label: string }[] = [
  { id: 'all', label: 'Overview' },
  { id: 'stay', label: 'My Stay' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'itinerary', label: 'My Itinerary' },
];

export function GuestPortalSection({
  onOpenConcierge,
}: {
  onOpenConcierge: (prefill?: string) => void;
}) {
  const [activeView, setActiveView] = useState<PortalView>('all');
  const [interactedIds, setInteractedIds] = useState<string[]>([]);
  const [activeNotice, setActiveNotice] = useState<PortalExperience | null>(null);
  const [itineraryDays, setItineraryDays] = useState<ItineraryDay[]>(INITIAL_ITINERARY);
  const [selectedDayId, setSelectedDayId] = useState<string>('day-1');
  const [savedItemIds, setSavedItemIds] = useState<string[]>(['it-1-1', 'it-2-3']);
  const [itineraryToast, setItineraryToast] = useState<string | null>(null);

  const selectedDay = useMemo(
    () => itineraryDays.find((d) => d.id === selectedDayId) || itineraryDays[0],
    [itineraryDays, selectedDayId]
  );

  const isExperienceInItinerary = (expId: string) =>
    itineraryDays.some((day) =>
      day.items.some((item) => item.sourceExperienceId === expId)
    );

  const isItineraryModified = useMemo(() => {
    const initialCount = INITIAL_ITINERARY.reduce((sum, d) => sum + d.items.length, 0);
    const currentCount = itineraryDays.reduce((sum, d) => sum + d.items.length, 0);
    return initialCount !== currentCount;
  }, [itineraryDays]);

  const showToast = (msg: string) => {
    setItineraryToast(msg);
    window.setTimeout(() => {
      setItineraryToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleExperienceAction = (exp: PortalExperience) => {
    setInteractedIds((prev) => (prev.includes(exp.id) ? prev : [...prev, exp.id]));
    setActiveNotice(exp);
  };

  const handleAddToItinerary = (exp: PortalExperience) => {
    if (isExperienceInItinerary(exp.id)) {
      setSelectedDayId(exp.defaultDayId);
      setActiveView((prev) => (prev === 'experiences' ? 'all' : prev));
      showToast(`${exp.title} is already in your demo itinerary.`);
      return;
    }

    const newItemId = `demo-${exp.id}-${Date.now()}`;
    setItineraryDays((prev) =>
      prev.map((day) => {
        if (day.id !== exp.defaultDayId) return day;
        const updated = [
          ...day.items,
          {
            id: newItemId,
            time: exp.defaultTime,
            title: `${exp.title} (Demo Request)`,
            location: exp.location,
            note: 'Added from Your Sakina Experience inside the guest portal preview.',
            category: exp.category,
            sourceExperienceId: exp.id,
          },
        ].sort((a, b) => a.time.localeCompare(b.time));
        return { ...day, items: updated };
      })
    );

    setSelectedDayId(exp.defaultDayId);
    const targetDay = itineraryDays.find((d) => d.id === exp.defaultDayId);
    showToast(
      `Added ${exp.title} to ${targetDay ? targetDay.label : 'your itinerary'} (demo only).`
    );
  };

  const handleRemoveItem = (dayId: string, itemId: string, title: string) => {
    setItineraryDays((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? { ...day, items: day.items.filter((i) => i.id !== itemId) }
          : day
      )
    );
    showToast(`Removed “${title}” from your demo itinerary.`);
  };

  const handleToggleSaveItem = (itemId: string) => {
    setSavedItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleResetItinerary = () => {
    setItineraryDays(INITIAL_ITINERARY);
    setInteractedIds([]);
    setActiveNotice(null);
    setSelectedDayId('day-1');
    showToast('Demo itinerary restored to the original curated schedule.');
  };

  const jumpToRooms = () => {
    const el = document.querySelector('#rooms');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showStay = activeView === 'all' || activeView === 'stay';
  const showExperiences = activeView === 'all' || activeView === 'experiences';
  const showItinerary = activeView === 'all' || activeView === 'itinerary';

  return (
    <section
      id="guest-portal"
      aria-labelledby="guest-portal-heading"
      className="py-20 sm:py-24 lg:py-32 bg-ivory border-t border-stone-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Portal Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 sm:pb-10 border-b border-stone-line">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] text-terracotta mb-3">
                <EightPointEmblem className="w-3.5 h-3.5 text-champagne shrink-0" />
                <span>Private Guest Preview</span>
                <span aria-hidden="true" className="text-champagne">·</span>
                <span className="text-ink-soft tracking-[0.06em]">Interactive Demo</span>
              </div>
              <h2
                id="guest-portal-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-ink leading-[1.08] mb-3"
              >
                {GUEST_STAY.portalTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                A serene digital companion designed for staying guests — preview your
                suite details, tailor experiences, and review a calm day-by-day rhythm.
              </p>
            </div>

            {/* Quiet Segmented View Controls */}
            <div
              role="tablist"
              aria-label="Guest portal views"
              className="flex items-center gap-1 p-1 bg-mist border border-stone-line self-start lg:self-end overflow-x-auto max-w-full no-scrollbar"
            >
              {VIEW_TABS.map((tab) => {
                const isActive = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveView(tab.id)}
                    className={`px-3.5 sm:px-4 min-h-[38px] text-xs font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-ivory text-ink border border-champagne/55 shadow-[0_2px_8px_-4px_rgba(48,43,37,0.12)]'
                        : 'text-ink-muted border border-transparent hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 1. Welcome Section (always anchors the portal) */}
        <Reveal delayMs={40}>
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 items-stretch border border-stone-line bg-mist/55 shadow-[0_18px_44px_-34px_rgba(48,43,37,0.18)]">
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 zellige-soft">
              <div>
                <p className="text-xs tracking-[0.18em] text-sage-deep mb-4">
                  Welcome to Dar Sakina
                </p>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-ink leading-[1.08] mb-2">
                  Good afternoon, {GUEST_STAY.guestName}
                </h3>
                <div className="h-px w-16 bg-champagne my-5 sm:my-6" />
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
                  {GUEST_STAY.welcomeMessage}
                </p>
              </div>

              <div className="space-y-6 pt-6 border-t border-champagne/40">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-ink-muted">
                  <span className="text-ink font-medium">{GUEST_STAY.suiteName}</span>
                  <span aria-hidden="true" className="text-champagne">·</span>
                  <span className="tabular-nums">
                    {GUEST_STAY.checkIn} – {GUEST_STAY.checkOut}
                  </span>
                  <span aria-hidden="true" className="text-champagne">·</span>
                  <span className="tabular-nums">{GUEST_STAY.guests} Guests</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenConcierge(
                        `Hello, I am ${GUEST_STAY.guestName} staying in ${GUEST_STAY.suiteName} (${GUEST_STAY.checkIn} to ${GUEST_STAY.checkOut}). What spa ritual do you recommend for my stay?`
                      )
                    }
                    className="w-full sm:w-auto min-h-[46px] px-6 bg-sage text-ivory text-xs sm:text-sm font-medium tracking-[0.03em] inline-flex items-center justify-center gap-2.5 hover:bg-sage-deep transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Message Concierge</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveView('itinerary')}
                    className="champagne-link min-h-[40px] sm:min-h-0 inline-flex items-center justify-center sm:justify-start text-xs sm:text-sm font-medium text-ink hover:text-sage-deep sm:pb-0.5 transition-colors cursor-pointer whitespace-nowrap self-center sm:self-auto"
                  >
                    Review My Itinerary
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-0 p-4 sm:p-5 lg:p-6 bg-sand/50 flex">
              <div className="relative w-full h-full overflow-hidden arch-card-media border border-champagne/45">
                <EditorialImage
                  src={GUEST_STAY.welcomeImage}
                  alt={GUEST_STAY.welcomeImageAlt}
                  fallbackTitle="Dar Sakina Courtyard"
                  containerClassName="w-full h-full min-h-[240px] lg:min-h-full"
                  className="hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent"
                />
                <p className="absolute bottom-4 left-5 right-5 text-xs tracking-[0.1em] text-ivory/95">
                  Courtyard Sanctuary · Marrakech
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 2. My Stay Summary Card */}
        {showStay && (
          <Reveal delayMs={60}>
            <div id="portal-stay" className="mt-14 sm:mt-16 lg:mt-20 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
                <div>
                  <p className="text-xs tracking-[0.16em] text-ink-soft mb-2">
                    01 · Reservation Summary
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-ink leading-tight">
                    My Stay
                  </h3>
                </div>
                <p className="text-xs tracking-[0.12em] text-sage-deep inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{GUEST_STAY.status}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-ivory border border-stone-line shadow-[0_18px_44px_-34px_rgba(48,43,37,0.16)]">
                <div className="lg:col-span-5 relative overflow-hidden">
                  <EditorialImage
                    src={GUEST_STAY.suiteImage}
                    alt={GUEST_STAY.suiteImageAlt}
                    fallbackTitle={GUEST_STAY.suiteName}
                    containerClassName="w-full h-full min-h-[240px] sm:min-h-[300px] lg:min-h-full"
                    className="hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent"
                  />
                  <div className="absolute bottom-5 left-6 right-6 text-ivory">
                    <p className="text-[11px] tracking-[0.14em] text-champagne-soft mb-1">
                      {GUEST_STAY.suiteSubtitle}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl leading-tight">
                      {GUEST_STAY.suiteName}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-8">
                  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-6 sm:gap-y-7 pb-7 border-b border-stone-line">
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                        Suite
                      </dt>
                      <dd className="font-display text-xl text-ink leading-snug">
                        {GUEST_STAY.suiteName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                        Check-in
                      </dt>
                      <dd className="text-sm sm:text-base text-ink tabular-nums">
                        {GUEST_STAY.checkIn}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                        Check-out
                      </dt>
                      <dd className="text-sm sm:text-base text-ink tabular-nums">
                        {GUEST_STAY.checkOut}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                        Guests
                      </dt>
                      <dd className="text-sm sm:text-base text-ink tabular-nums">
                        {GUEST_STAY.guests} Adults
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                        Duration
                      </dt>
                      <dd className="text-sm sm:text-base text-ink tabular-nums">
                        {GUEST_STAY.nights} Nights
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                        Reference
                      </dt>
                      <dd className="text-sm text-ink tabular-nums">
                        {GUEST_STAY.reference}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1">
                      <p className="text-xs tracking-[0.1em] text-sage-deep">
                        Status · {GUEST_STAY.status}
                      </p>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {GUEST_STAY.arrivalNote}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={jumpToRooms}
                      className="w-full sm:w-auto min-h-[44px] px-5 border border-stone-line bg-mist/40 text-xs font-medium text-ink hover:border-sage hover:text-sage-deep transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2"
                    >
                      <span>View Suite Preview</span>
                      <Compass className="w-3.5 h-3.5 text-sage" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* 3. Your Sakina Experience */}
        {showExperiences && (
          <Reveal delayMs={80}>
            <div id="portal-experiences" className="mt-16 sm:mt-20 lg:mt-24 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-9">
                <div>
                  <p className="text-xs tracking-[0.16em] text-ink-soft mb-2">
                    02 · Tailored Moments
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-ink leading-tight">
                    Your Sakina Experience
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-ink-muted max-w-sm">
                  Select any curated ritual below to preview an instant demo request — no
                  real reservation is placed.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
                {PORTAL_EXPERIENCES.map((exp) => {
                  const isRequested = interactedIds.includes(exp.id);
                  const isActive = activeNotice?.id === exp.id;

                  return (
                    <article
                      key={exp.id}
                      className={`flex flex-col bg-ivory border transition-all duration-300 ${
                        isActive
                          ? 'border-champagne shadow-[0_14px_34px_-24px_rgba(48,43,37,0.22)]'
                          : 'border-stone-line hover:border-champagne/70'
                      }`}
                    >
                      <EditorialImage
                        src={exp.image}
                        alt={exp.imageAlt}
                        fallbackTitle={exp.title}
                        containerClassName="aspect-[4/3] w-full"
                        className="hover:scale-[1.04]"
                      />

                      <div className="flex flex-col flex-1 p-5 sm:p-6">
                        <p className="text-[11px] tracking-[0.1em] text-ink-soft mb-2 flex items-center gap-2">
                          <span className="tabular-nums text-champagne">{exp.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.category}</span>
                        </p>

                        <h4 className="font-display text-2xl text-ink leading-snug mb-2">
                          {exp.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mb-5 flex-1">
                          {exp.description}
                        </p>

                        <div className="pt-4 border-t border-stone-line/80 space-y-3.5">
                          <p className="text-xs text-ink-soft tabular-nums flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-champagne shrink-0" />
                            <span className="truncate">{exp.timing}</span>
                          </p>

                          <button
                            type="button"
                            onClick={() => handleExperienceAction(exp)}
                            className={`w-full min-h-[42px] px-4 text-xs font-medium tracking-[0.03em] inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                              isRequested
                                ? 'bg-sage-mist text-sage-deep border border-sage/35 hover:bg-sage hover:text-ivory'
                                : 'bg-sage text-ivory hover:bg-sage-deep'
                            }`}
                          >
                            {isRequested ? (
                              <>
                                <Check className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {exp.actionLabel === 'Explore'
                                    ? 'Explored · View Note'
                                    : 'Requested · View Note'}
                                </span>
                              </>
                            ) : (
                              <>
                                <span>{exp.actionLabel}</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Polished Inline Demo Confirmation Banner */}
              {activeNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 p-5 sm:p-6 bg-mist/75 border border-champagne/65 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="flex items-start gap-3.5 max-w-2xl">
                    <div className="w-9 h-9 rounded-full bg-sage text-ivory flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-sage-deep mb-1">
                        Demo Confirmation · {activeNotice.title}
                      </p>
                      <h4 className="font-display text-xl sm:text-2xl text-ink leading-snug mb-1">
                        {activeNotice.confirmationTitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {activeNotice.confirmationMessage}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleAddToItinerary(activeNotice)}
                      className="min-h-[42px] px-4 bg-ivory border border-sage/50 text-xs font-medium text-sage-deep hover:bg-sage hover:text-ivory transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {isExperienceInItinerary(activeNotice.id)
                          ? 'In My Itinerary'
                          : 'Add to My Itinerary'}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label="Dismiss confirmation"
                      onClick={() => setActiveNotice(null)}
                      className="w-10 h-10 flex items-center justify-center text-ink-soft hover:text-ink transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        )}

        {/* 4. My Itinerary */}
        {showItinerary && (
          <Reveal delayMs={100}>
            <div id="portal-itinerary" className="mt-16 sm:mt-20 lg:mt-24 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div>
                  <p className="text-xs tracking-[0.16em] text-ink-soft mb-2">
                    03 · Curated Schedule
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-ink leading-tight">
                    My Itinerary
                  </h3>
                </div>

                <div className="flex items-center gap-4">
                  <p className="text-xs text-ink-soft tabular-nums">
                    {GUEST_STAY.checkIn} – {GUEST_STAY.checkOut}
                  </p>
                  {isItineraryModified && (
                    <button
                      type="button"
                      onClick={handleResetItinerary}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-sage-deep hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Demo</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Day Tabs */}
              <div className="flex items-center gap-5 sm:gap-8 border-b border-stone-line overflow-x-auto no-scrollbar mb-2">
                {itineraryDays.map((day) => {
                  const isActive = day.id === selectedDay.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => setSelectedDayId(day.id)}
                      className={`relative pb-4 pt-2 text-left whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive ? 'text-ink' : 'text-ink-soft hover:text-ink-muted'
                      }`}
                    >
                      <span className="block font-display text-lg sm:text-xl leading-tight">
                        {day.label}
                      </span>
                      <span className="block text-[11px] tracking-[0.06em] tabular-nums mt-0.5">
                        {day.dateLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-champagne transition-transform duration-300 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Live Toast for Itinerary Updates */}
              {itineraryToast && (
                <div
                  role="status"
                  className="mt-4 px-4 py-3 bg-sage-mist/65 border border-sage/30 text-xs text-sage-deep inline-flex items-center gap-2"
                >
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{itineraryToast}</span>
                </div>
              )}

              {/* Day Theme Header */}
              <div className="pt-6 pb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="font-display italic text-xl sm:text-2xl text-ink-muted">
                  {selectedDay.theme}
                </p>
                <p className="text-xs text-ink-soft tabular-nums">
                  {selectedDay.items.length}{' '}
                  {selectedDay.items.length === 1 ? 'moment' : 'moments'} planned
                </p>
              </div>

              {/* Quiet Chronological Timeline */}
              <div className="divide-y divide-stone-line border-y border-stone-line bg-mist/35">
                {selectedDay.items.map((item) => {
                  const isSaved = savedItemIds.includes(item.id);
                  const isAddedByUser = Boolean(item.sourceExperienceId);

                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 px-5 sm:px-8 py-6 sm:py-7 items-start hover:bg-ivory/80 transition-colors"
                    >
                      <div className="sm:col-span-2 flex sm:flex-col items-baseline sm:items-start gap-3 sm:gap-1">
                        <span className="font-display text-2xl sm:text-[1.65rem] text-sage-deep tabular-nums leading-none">
                          {item.time}
                        </span>
                        <span className="text-[11px] tracking-[0.1em] text-ink-soft">
                          {item.category}
                        </span>
                      </div>

                      <div className="sm:col-span-8">
                        <h4 className="font-display text-xl sm:text-2xl text-ink leading-snug mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-ink-soft inline-flex items-center gap-1.5 mb-2">
                          <MapPin className="w-3 h-3 text-champagne shrink-0" />
                          <span>{item.location}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-2xl">
                          {item.note}
                        </p>
                      </div>

                      <div className="sm:col-span-2 flex items-center sm:justify-end gap-1.5 pt-1">
                        <button
                          type="button"
                          aria-label={
                            isSaved
                              ? `Remove ${item.title} from favorites`
                              : `Save ${item.title}`
                          }
                          aria-pressed={isSaved}
                          onClick={() => handleToggleSaveItem(item.id)}
                          className={`min-h-[38px] px-2.5 inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                            isSaved
                              ? 'text-sage-deep'
                              : 'text-ink-soft hover:text-ink'
                          }`}
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${isSaved ? 'fill-sage text-sage' : ''}`}
                          />
                          <span className="sm:hidden lg:inline">
                            {isSaved ? 'Saved' : 'Save'}
                          </span>
                        </button>

                        {isAddedByUser && (
                          <button
                            type="button"
                            aria-label={`Remove ${item.title}`}
                            onClick={() =>
                              handleRemoveItem(selectedDay.id, item.id, item.title)
                            }
                            className="w-9 h-9 flex items-center justify-center text-ink-soft hover:text-terracotta-deep transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        {/* Quiet Closing Disclaimer */}
        <ZelligeDivider className="mt-14 sm:mt-16 mb-6" />
        <p className="text-center text-xs text-ink-soft leading-relaxed">
          {GUEST_STAY.portalTitle} is a fictional front-end demonstration for{' '}
          <span className="text-ink-muted">DAR SAKINA</span> — dates, stay details, and
          experience requests are illustrative only and do not create real reservations.
        </p>
      </div>
    </section>
  );
}
