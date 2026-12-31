import { useState } from 'react';
import {
  formatMad,
  RITUALS,
  RitualItem,
  TreatmentCategory,
} from '../data/maisonData';
import { EditorialImage, Reveal, ZelligeDivider } from './GeometricMark';

const CATEGORIES: TreatmentCategory[] = [
  'All',
  'Hammam',
  'Bodywork',
  'Facial Care',
];

export function RitualsSection({
  onSelectRitual,
  onQuickReserve,
}: {
  onSelectRitual: (ritual: RitualItem) => void;
  onQuickReserve: (ritualId: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('All');

  const filteredTreatments =
    activeCategory === 'All'
      ? RITUALS
      : RITUALS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="treatments"
      className="py-20 sm:py-24 lg:py-32 bg-ivory relative overflow-x-clip"
    >
      {/* Whisper-soft zellige lattice across top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none zellige-soft absolute inset-x-0 top-0 h-40 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Header + Category Filter */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 sm:gap-8 pb-10 sm:pb-12">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.18em] text-terracotta mb-3">
                Signature Treatments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-ink leading-[1.08]">
                Moroccan Rituals of Stillness
              </h2>
              <p className="text-base text-ink-muted mt-4 leading-relaxed max-w-lg">
                Each private ceremony pairs ancestral Moroccan botanicals with warm
                sunlight and concludes with herbal tea in the garden salon.
              </p>
            </div>

            {/* 2x2 grid on narrow phones, serene inline segmented tabs on sm+ */}
            <div
              role="tablist"
              aria-label="Filter treatments by category"
              className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-sand/80 border border-stone-line w-full sm:w-auto lg:self-end"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] sm:min-h-[38px] px-3 sm:px-4 text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-ivory text-sage-deep shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {category === 'All' ? 'All Treatments' : category}
                  </button>
                );
              })}
            </div>
          </div>
          <ZelligeDivider />
        </Reveal>

        {/* Airy Individual Contemporary Arched Treatment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 pt-12 sm:pt-14">
          {filteredTreatments.map((treatment, idx) => (
            <Reveal key={treatment.id} delayMs={(idx % 3) * 65}>
              <article className="group flex flex-col h-full bg-ivory border border-stone-line hover:border-champagne transition-all duration-300 hover:shadow-[0_18px_40px_-28px_rgba(48,43,37,0.22)]">
                {/* Soft Sand Arch Photographic Frame */}
                <div className="px-4 pt-4 bg-mist/75">
                  <button
                    type="button"
                    onClick={() => onSelectRitual(treatment)}
                    aria-label={`View details for ${treatment.title}`}
                    className="block aspect-[4/3] w-full overflow-hidden arch-card-media bg-sand border border-champagne/30 text-left cursor-pointer"
                  >
                    <EditorialImage
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      fallbackTitle={treatment.title}
                      containerClassName="w-full h-full"
                      className="group-hover:scale-[1.04]"
                    />
                  </button>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-5 sm:p-6 lg:p-7">
                  <div className="flex items-center justify-between gap-3 text-xs mb-2.5 tabular-nums">
                    <span className="text-terracotta tracking-[0.04em]">
                      {treatment.index} · {treatment.category}
                    </span>
                    <span className="text-ink-soft">
                      {treatment.durationMinutes} min
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRitual(treatment)}
                    className="text-left cursor-pointer"
                  >
                    <h3 className="font-display text-2xl font-medium text-ink group-hover:text-sage-deep transition-colors duration-200 leading-snug mb-2.5">
                      {treatment.title}
                    </h3>
                  </button>

                  <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed mb-7 flex-1">
                    {treatment.summary}
                  </p>

                  {/* Aligned Price & Soft Sage CTA Footer */}
                  <div className="mt-auto pt-4 sm:pt-5 border-t border-stone-line flex items-center justify-between gap-4">
                    <div className="tabular-nums">
                      <span className="font-display text-2xl font-medium text-ink">
                        {formatMad(treatment.priceMad)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectRitual(treatment)}
                        className="champagne-link min-h-[44px] sm:min-h-0 flex items-center text-xs font-medium text-ink-muted hover:text-ink whitespace-nowrap transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickReserve(treatment.id)}
                        className="min-h-[44px] sm:min-h-[38px] px-5 sm:px-4 text-xs font-medium bg-sage text-ivory hover:bg-sage-deep whitespace-nowrap transition-colors duration-200 cursor-pointer"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="text-xs text-ink-soft mt-10 leading-relaxed">
          Sample treatments and prices shown in MAD are fictional demonstration content for this portfolio concept.
        </p>
      </div>
    </section>
  );
}
