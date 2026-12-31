import { useState } from 'react';
import { BRAND, SANCTUARY_SPACES } from '../data/maisonData';
import {
  EditorialImage,
  EightPointEmblem,
  Reveal,
  ZelligeDivider,
} from './GeometricMark';

export function SanctuarySection() {
  const [activeId, setActiveId] = useState(SANCTUARY_SPACES[0].id);
  const current =
    SANCTUARY_SPACES.find((s) => s.id === activeId) || SANCTUARY_SPACES[0];

  return (
    <section
      id="the-riad"
      className="py-20 sm:py-24 lg:py-32 bg-sage-mist/60 zellige-soft border-y border-stone-line relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Philosophy introduction */}
        <Reveal>
          <div className="max-w-3xl mb-12 sm:mb-14 lg:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <EightPointEmblem className="w-5 h-5 text-champagne shrink-0" />
              <p className="text-xs tracking-[0.18em] text-sage-deep">
                The Riad · {BRAND.descriptor}
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-ink leading-[1.08] mb-5">
              Heritage Craft in Quiet Light
            </h2>
            <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
              Conceived as a calm refuge of hand-troweled lime tadelakt, pale olive
              zellige, contemporary arches, and drifting linen curtains, every space
              invites unhurried serenity.
            </p>
          </div>
        </Reveal>

        {/* Scroll-safe single-row interactive space tabs */}
        <div
          role="tablist"
          aria-label="Explore the riad spaces"
          className="flex items-center gap-6 sm:gap-10 border-b border-stone-line mb-8 sm:mb-12 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {SANCTUARY_SPACES.map((space) => {
            const isActive = space.id === activeId;
            return (
              <button
                key={space.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(space.id)}
                className={`min-h-[48px] pb-3.5 text-sm font-medium border-b-2 -mb-px transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-sage text-ink'
                    : 'border-transparent text-ink-soft hover:text-ink'
                }`}
              >
                {space.label}
              </button>
            );
          })}
        </div>

        {/* Light, sunlit framed architectural showcase */}
        <div
          key={current.id}
          className="animate-hero-rise-1 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[470px] w-full p-2.5 sm:p-3 border border-champagne/45 bg-ivory">
            <EditorialImage
              src={current.image}
              alt={current.imageAlt}
              fallbackTitle={current.title}
              containerClassName="w-full h-full"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-ivory p-6 sm:p-8 lg:p-10 border border-stone-line">
            <div>
              <p className="text-xs tracking-[0.14em] text-terracotta mb-3">
                {current.subtitle}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-ink leading-tight mb-5">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-8">
                {current.description}
              </p>

              <ZelligeDivider className="mb-6" />

              <div className="mb-8">
                <p className="text-xs tracking-[0.1em] text-ink-soft mb-2.5">
                  Organic Materials
                </p>
                <p className="text-sm text-ink leading-relaxed">
                  {current.materials.join(' · ')}
                </p>
              </div>
            </div>

            <div className="border-t border-stone-line pt-5">
              <p className="font-display italic text-lg sm:text-xl text-ink-muted leading-snug">
                “{current.lightNote}”
              </p>
            </div>
          </div>
        </div>

        {/* Subtle editorial bridge into interactive room tour & mood journey */}
        <div className="mt-8 sm:mt-10 pt-6 border-t border-stone-line/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <a
            href="#rooms"
            className="champagne-link inline-flex items-center gap-2 text-ink hover:text-sage-deep transition-colors self-start"
          >
            <span>Explore our suite concepts</span>
            <span aria-hidden="true" className="text-champagne">→</span>
          </a>
          <a
            href="#experience"
            className="champagne-link inline-flex items-center gap-2 text-ink-muted hover:text-sage-deep transition-colors self-start sm:self-auto"
          >
            <span>Personalize your visit with The Sakina Experience</span>
            <span aria-hidden="true" className="text-champagne">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
