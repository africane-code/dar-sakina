import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Heart,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  buildAllEscapeItemsMap,
  ESCAPE_MOODS,
  EscapeMoodId,
  getCuratedItemsForMood,
} from '../data/experienceData';
import { BRAND, formatMad } from '../data/maisonData';
import { JOURNAL_STORIES, JournalStory } from '../data/journalData';
import { BookingContext } from './ModalsAndDrawers';
import {
  EditorialImage,
  EightPointEmblem,
  Reveal,
  ZelligeDivider,
} from './GeometricMark';

type Step = 1 | 2 | 3;

export function SakinaExperienceSection({
  onOpenStory,
  onOpenBooking,
}: {
  onOpenStory: (story: JournalStory) => void;
  onOpenBooking: (ritualId?: string, context?: BookingContext) => void;
}) {
  const [step, setStep] = useState<Step>(1);
  const [selectedMoodId, setSelectedMoodId] = useState<EscapeMoodId>('serenity');
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [showWhatsappPreview, setShowWhatsappPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const allItemsMap = useMemo(() => buildAllEscapeItemsMap(), []);

  const currentMood =
    ESCAPE_MOODS.find((mood) => mood.id === selectedMoodId) || ESCAPE_MOODS[0];

  const curatedItems = useMemo(
    () => getCuratedItemsForMood(currentMood),
    [currentMood]
  );

  const selectedItems = useMemo(
    () =>
      selectedKeys
        .map((key) => allItemsMap[key])
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [selectedKeys, allItemsMap]
  );

  const sampleSubtotalMad = useMemo(
    () => selectedItems.reduce((sum, item) => sum + (item.priceMad || 0), 0),
    [selectedItems]
  );

  const firstSelectedRitualId = selectedItems.find((i) => i.ritualId)?.ritualId;

  const whatsappMessage = useMemo(() => {
    const lines = [
      `Hello ${BRAND.name},`,
      `I created my personalized escape ("My Sakina Escape") inspired by: ${currentMood.label}.`,
      '',
    ];
    if (selectedItems.length > 0) {
      lines.push('Selected experiences:');
      selectedItems.forEach((item) => {
        const priceSuffix = item.priceMad
          ? ` — Sample: ${formatMad(item.priceMad)}`
          : '';
        lines.push(`• ${item.title} (${item.type}${priceSuffix})`);
      });
      if (sampleSubtotalMad > 0) {
        lines.push('');
        lines.push(`Sample total (Demo): ${formatMad(sampleSubtotalMad)}`);
      }
    } else {
      lines.push('I would love to inquire about a serene experience at DAR SAKINA.');
    }
    lines.push('');
    lines.push('[Portfolio concept – demo inquiry message]');
    return lines.join('\n');
  }, [currentMood.label, selectedItems, sampleSubtotalMad]);

  const handleChooseMood = (moodId: EscapeMoodId) => {
    setSelectedMoodId(moodId);
    setShowWhatsappPreview(false);
    setCopied(false);
    setStep(2);
  };

  const toggleFavorite = (key: string) => {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
    setShowWhatsappPreview(false);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSelectedKeys([]);
    setShowWhatsappPreview(false);
    setCopied(false);
    setStep(1);
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 lg:py-32 bg-[#f9f4eb] border-b border-stone-line relative overflow-x-clip"
    >
      {/* Subtle zellige whisper top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none zellige-soft absolute inset-x-0 top-0 h-44 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Heading + Interactive Step Progress */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-3 mb-3.5">
              <EightPointEmblem className="w-4 h-4 text-champagne shrink-0" />
              <p className="text-xs tracking-[0.2em] text-sage-deep">
                THE SAKINA EXPERIENCE
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-normal text-ink leading-[1.08] mb-4">
              What does your soul need today?
            </h2>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Choose a mood to reveal curated treatments, peaceful spaces, botanicals,
              and stories from across our house — then gather your favorites into{' '}
              <span className="italic font-display text-lg text-ink">
                My Sakina Escape
              </span>
              .
            </p>
          </div>

          {/* Interactive Stepper */}
          <div
            role="tablist"
            aria-label="Discovery journey steps"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-10 sm:mb-12"
          >
            {[
              { id: 1 as Step, label: '01 · Choose Mood' },
              { id: 2 as Step, label: '02 · Curated Picks' },
              {
                id: 3 as Step,
                label: `03 · My Sakina Escape (${selectedKeys.length})`,
              },
            ].map((item) => {
              const isActive = step === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStep(item.id)}
                  className={`min-h-[42px] px-4 sm:px-5 text-xs font-medium tracking-[0.04em] border transition-all duration-200 whitespace-nowrap cursor-pointer tabular-nums ${
                    isActive
                      ? 'bg-sage text-ivory border-sage'
                      : 'bg-ivory text-ink-muted border-stone-line hover:border-champagne hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <ZelligeDivider className="mb-10 sm:mb-14" />
        </Reveal>

        {/* STEP 1 — Mood Selection */}
        {step === 1 && (
          <div
            key="step-mood"
            className="animate-hero-rise-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
          >
            {ESCAPE_MOODS.map((mood) => {
              const isCurrent = mood.id === selectedMoodId;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => handleChooseMood(mood.id)}
                  className={`group flex flex-col text-left bg-ivory border transition-all duration-300 cursor-pointer hover:shadow-[0_18px_40px_-28px_rgba(48,43,37,0.22)] ${
                    isCurrent
                      ? 'border-sage'
                      : 'border-stone-line hover:border-champagne'
                  }`}
                >
                  <div className="p-2 bg-sand/55">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-sand">
                      <EditorialImage
                        src={mood.image}
                        alt={mood.imageAlt}
                        fallbackTitle={mood.label}
                        containerClassName="w-full h-full"
                        className="group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <h3 className="font-display text-2xl sm:text-3xl font-normal text-ink group-hover:text-sage-deep transition-colors mb-2">
                      {mood.label}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed mb-6 flex-1">
                      {mood.tagline}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-sage-deep group-hover:text-ink transition-colors">
                      <span>Explore {mood.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* STEP 2 — Personalized Curated Experiences */}
        {step === 2 && (
          <div key={`step-curated-${currentMood.id}`} className="animate-hero-rise-1">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 text-xs text-ink-soft hover:text-ink mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-sage" />
                  <span>Change mood</span>
                </button>
                <h3 className="font-display text-3xl sm:text-4xl font-normal text-ink mb-2">
                  Curated for {currentMood.label}
                </h3>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {currentMood.reflection}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-full md:w-auto min-h-[48px] px-7 bg-sage text-ivory text-sm font-medium inline-flex items-center justify-center gap-2.5 hover:bg-sage-deep transition-colors whitespace-nowrap cursor-pointer tabular-nums"
              >
                <span>My Sakina Escape ({selectedKeys.length})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {curatedItems.map((item) => {
                const isSelected = selectedKeys.includes(item.key);
                return (
                  <article
                    key={item.key}
                    className={`flex flex-col h-full bg-ivory border transition-all duration-200 ${
                      isSelected ? 'border-sage shadow-xs' : 'border-stone-line'
                    }`}
                  >
                    <div className="p-2 bg-sand/50">
                      <div className="aspect-[4/3] w-full overflow-hidden bg-sand">
                        <EditorialImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                          containerClassName="w-full h-full"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col flex-1 p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="text-sage-deep font-medium">
                          {item.type}
                        </span>
                        {item.priceMad ? (
                          <span className="text-ink tabular-nums font-medium">
                            {formatMad(item.priceMad)}
                          </span>
                        ) : null}
                      </div>

                      <h4 className="font-display text-2xl font-medium text-ink leading-snug mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-ink-soft mb-6 flex-1">
                        {item.subtitle}
                      </p>

                      <div className="flex items-center gap-2.5 mt-auto">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(item.key)}
                          className={`flex-1 min-h-[44px] px-4 text-xs font-medium inline-flex items-center justify-center gap-2 border transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-sage text-ivory border-sage'
                              : 'bg-ivory text-ink border-stone-line hover:border-sage hover:text-sage-deep'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Saved to Escape</span>
                            </>
                          ) : (
                            <>
                              <Heart className="w-3.5 h-3.5" />
                              <span>Save Favorite</span>
                            </>
                          )}
                        </button>

                        {item.storyId && (
                          <button
                            type="button"
                            aria-label={`Read ${item.title}`}
                            onClick={() => {
                              const found = JOURNAL_STORIES.find(
                                (s) => s.id === item.storyId
                              );
                              if (found) onOpenStory(found);
                            }}
                            className="min-h-[44px] px-3.5 border border-stone-line text-ink-muted hover:text-sage-deep hover:border-sage inline-flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <BookOpen className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 pt-6 border-t border-stone-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-ink-soft">
                All items and sample MAD prices come directly from the existing DAR SAKINA demonstration content.
              </p>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="champagne-link min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 text-sm font-medium text-sage-deep hover:text-ink cursor-pointer self-start sm:self-auto"
              >
                <span>Continue to My Sakina Escape</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — Personalized Summary: "My Sakina Escape" */}
        {step === 3 && (
          <div key="step-summary" className="animate-hero-rise-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Saved Experiences List */}
              <div className="lg:col-span-7 bg-ivory p-6 sm:p-8 lg:p-10 border border-stone-line">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-line mb-6">
                  <div>
                    <p className="text-xs tracking-[0.14em] text-sage-deep mb-1">
                      Mood · {currentMood.label}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-normal text-ink">
                      My Sakina Escape
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink min-h-[40px] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-sage" />
                    <span>Add more picks</span>
                  </button>
                </div>

                {selectedItems.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-display text-2xl text-ink mb-2">
                      No favorites selected yet
                    </p>
                    <p className="text-sm text-ink-muted max-w-sm mx-auto mb-6">
                      Choose a few treatments, riad spaces, products, or journal stories
                      to build your personalized escape summary.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="min-h-[46px] px-6 bg-sage text-ivory text-sm font-medium hover:bg-sage-deep transition-colors cursor-pointer"
                    >
                      Browse {currentMood.label} Picks
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-stone-line">
                    {selectedItems.map((item) => (
                      <li
                        key={item.key}
                        className="py-4 first:pt-0 flex items-center gap-4"
                      >
                        <div className="w-20 h-16 bg-sand shrink-0 overflow-hidden border border-stone-line/60">
                          <EditorialImage
                            src={item.image}
                            alt={item.imageAlt}
                            fallbackTitle={item.title}
                            containerClassName="w-full h-full"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-sage-deep">{item.type}</p>
                          <h4 className="font-display text-xl text-ink leading-snug truncate">
                            {item.title}
                          </h4>
                          <p className="text-xs text-ink-soft truncate">
                            {item.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {item.priceMad ? (
                            <span className="text-sm font-medium text-ink tabular-nums hidden sm:inline">
                              {formatMad(item.priceMad)}
                            </span>
                          ) : null}
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from My Sakina Escape`}
                            onClick={() => toggleFavorite(item.key)}
                            className="w-9 h-9 flex items-center justify-center text-ink-soft hover:text-ink cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {selectedItems.length > 0 && sampleSubtotalMad > 0 && (
                  <div className="mt-6 pt-5 border-t border-stone-line flex items-baseline justify-between gap-4 tabular-nums">
                    <div>
                      <p className="text-xs text-ink-soft">
                        Sample Total (Demo Prices Only)
                      </p>
                    </div>
                    <p className="font-display text-2xl sm:text-3xl text-ink">
                      {formatMad(sampleSubtotalMad)}
                    </p>
                  </div>
                )}
              </div>

              {/* WhatsApp Inquiry & Booking Actions Panel */}
              <div className="lg:col-span-5 bg-ivory p-6 sm:p-8 border border-champagne/45 space-y-5">
                <div>
                  <p className="text-xs tracking-[0.14em] text-champagne mb-2">
                    Share Your Selection
                  </p>
                  <h4 className="font-display text-2xl sm:text-3xl font-normal text-ink mb-2">
                    Inquire About This Escape
                  </h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Preview your personalized WhatsApp inquiry message or open the demo
                    booking form with your selection.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowWhatsappPreview((prev) => !prev)}
                    className="w-full min-h-[50px] px-6 bg-sage text-ivory text-sm font-medium inline-flex items-center justify-center gap-2.5 hover:bg-sage-deep transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Send via WhatsApp (Demo)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(firstSelectedRitualId, {
                        sourceLabel: 'My Sakina Escape',
                        summary: `Curated around ${currentMood.label}`,
                        items: selectedItems.map((i) => i.title),
                      })
                    }
                    className="w-full min-h-[48px] px-6 border border-stone-line bg-ivory text-ink text-sm font-medium hover:border-sage hover:text-sage-deep transition-colors cursor-pointer"
                  >
                    Open Booking Form
                  </button>
                </div>

                {showWhatsappPreview && (
                  <div className="p-4 bg-mist border border-stone-line space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-sage-deep">
                        WhatsApp Message Preview (Demo)
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-sage-deep cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-sage" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs text-ink-muted whitespace-pre-wrap font-sans leading-relaxed">
                      {whatsappMessage}
                    </pre>
                    <p className="text-xs text-ink-soft pt-2 border-t border-stone-line/80">
                      Portfolio demo only: no real message is sent and {BRAND.phone} is a
                      fictional placeholder number.
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t border-stone-line flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Explore another mood
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-ink cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Start over</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
