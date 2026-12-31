import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, SANCTUARY_FACTS } from '../data/maisonData';
import { EightPointEmblem } from './GeometricMark';

export function HeroSection({ onReserveClick }: { onReserveClick: () => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative w-full bg-ivory">
      <div className="relative w-full min-h-[84svh] sm:min-h-[88vh] md:min-h-[92vh] flex items-end overflow-hidden bg-sand">
        {/* Background Sunlit Contemporary Moroccan Riad Photography */}
        {imgError ? (
          <div className="absolute inset-0 bg-gradient-to-br from-sand via-ivory to-sage-mist flex items-center justify-center">
            <EightPointEmblem className="w-24 h-24 text-champagne/60" />
          </div>
        ) : (
          <img
            src={BRAND.heroImage}
            alt="Sunlit DAR SAKINA sanctuary with sculpted warm ivory Moroccan arches, flowing cream linen curtains, and a pale sage reflecting pool"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="animate-hero-settle absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Whisper-soft sunlit scrim ensuring serene brightness AND crisp legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ivory/95 via-ivory/48 to-transparent sm:bg-gradient-to-r sm:from-ivory/90 sm:via-ivory/45 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ivory/80 to-transparent"
        />

        {/* Delicate minimal architectural frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-10 top-24 bottom-8 border-x border-t border-champagne/35"
        />

        {/* Airy editorial hero content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-14 pt-36 pb-12 sm:pt-44 sm:pb-20 md:pb-24">
          <div className="max-w-2xl">
            <div className="animate-hero-rise-1 flex items-center gap-3 mb-5 sm:mb-7">
              <EightPointEmblem className="w-4 h-4 text-champagne shrink-0" />
              <p className="text-xs sm:text-sm tracking-[0.2em] text-ink-muted flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>{BRAND.descriptor}</span>
                <span aria-hidden="true" className="text-champagne">·</span>
                <span className="tracking-[0.06em]">{BRAND.businessType}</span>
              </p>
            </div>

            <div className="animate-rule-grow h-px w-20 bg-champagne mb-6 sm:mb-8" />

            <h1 className="animate-hero-rise-2 font-display font-normal text-ink leading-[1.06] tracking-[-0.01em] text-[clamp(2.45rem,7vw,4.7rem)] max-w-[15ch] sm:max-w-[17ch] mb-5 sm:mb-7">
              {BRAND.tagline}
            </h1>

            <p className="animate-hero-rise-3 text-base sm:text-lg leading-relaxed text-ink-muted max-w-lg mb-8 sm:mb-11">
              A peaceful sanctuary of sculpted limestone arches, soft sage waters,
              natural sunlight, and restorative Moroccan rituals in Marrakech, Morocco.
            </p>

            <div className="animate-hero-rise-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
              <button
                type="button"
                onClick={onReserveClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-sage text-ivory px-8 min-h-[52px] text-sm font-medium tracking-[0.03em] hover:bg-sage-deep transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Reserve a Treatment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#treatments"
                className="champagne-link inline-flex items-center justify-center sm:justify-start min-h-[44px] sm:min-h-0 text-sm font-medium text-ink hover:text-sage-deep border-b border-ink/25 sm:pb-1 transition-colors duration-200 whitespace-nowrap shrink-0 self-center sm:self-auto"
              >
                Explore Treatments
              </a>
            </div>

            <div className="animate-hero-rise-4 mt-5 sm:mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs tracking-[0.06em] text-ink-muted">
              <a
                href="#rooms"
                className="champagne-link py-1 hover:text-sage-deep transition-colors whitespace-nowrap"
              >
                Explore the Rooms
              </a>
              <span aria-hidden="true" className="text-champagne">·</span>
              <a
                href="#experience"
                className="champagne-link py-1 hover:text-sage-deep transition-colors whitespace-nowrap"
              >
                The Sakina Experience
              </a>
              <span aria-hidden="true" className="text-champagne">·</span>
              <a
                href="#guest-portal"
                className="champagne-link py-1 hover:text-sage-deep transition-colors whitespace-nowrap"
              >
                Guest Portal
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Serene Warm Ivory Facts Strip */}
      <div className="bg-ivory border-y border-stone-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {SANCTUARY_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`py-6 sm:py-8 border-stone-line ${
                  idx % 2 === 0 ? 'pr-4 sm:pr-6 border-r' : 'pl-4 sm:pl-6'
                } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
                  idx === 1 ? 'lg:border-r lg:pr-6' : ''
                } ${idx === 2 ? 'lg:pl-6' : ''} ${
                  idx === 0 ? 'lg:pl-0' : ''
                } ${idx === 3 ? 'lg:pr-0' : ''}`}
              >
                <p className="text-xs tracking-[0.1em] text-ink-soft mb-1.5">
                  {fact.label}
                </p>
                <p className="font-display text-lg sm:text-xl text-ink tabular-nums leading-snug">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
