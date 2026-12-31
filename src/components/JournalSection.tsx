import { ArrowRight } from 'lucide-react';
import { JOURNAL_STORIES, JournalStory } from '../data/journalData';
import {
  EditorialImage,
  EightPointEmblem,
  Reveal,
  ZelligeDivider,
} from './GeometricMark';

export function JournalSection({
  onOpenStory,
}: {
  onOpenStory: (story: JournalStory) => void;
}) {
  const [leadStory, ...secondaryStories] = JOURNAL_STORIES;

  return (
    <section
      id="journal"
      className="py-20 sm:py-24 lg:py-32 bg-[#f7f1e8] border-y border-stone-line relative overflow-x-clip"
    >
      {/* Delicate ambient zellige accent along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none zellige-soft absolute inset-x-0 top-0 h-44 opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Magazine Masthead */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3.5">
                <EightPointEmblem className="w-4 h-4 text-champagne shrink-0" />
                <p className="text-xs tracking-[0.2em] text-sage-deep">
                  Editorial Magazine
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[0.02em] text-ink leading-[1.06]">
                THE SAKINA JOURNAL
              </h2>
            </div>

            <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
              Reflections on Moroccan culture, unhurried mornings, ancestral wellness
              traditions, and the quiet beauty of seasonal hospitality.
            </p>
          </div>
          <ZelligeDivider />
        </Reveal>

        {/* Lead Asymmetric Feature Story (Story 01) */}
        <Reveal delayMs={60}>
          <article className="group pt-12 sm:pt-16 pb-16 sm:pb-20 border-b border-stone-line grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <button
              type="button"
              onClick={() => onOpenStory(leadStory)}
              aria-label={`Discover story: ${leadStory.title}`}
              className="lg:col-span-7 block w-full text-left cursor-pointer"
            >
              <div className="p-2.5 sm:p-3 bg-ivory border border-stone-line group-hover:border-champagne transition-colors duration-300">
                <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-sand">
                  <EditorialImage
                    src={leadStory.image}
                    alt={leadStory.imageAlt}
                    fallbackTitle={leadStory.title}
                    containerClassName="w-full h-full"
                    className="group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </button>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="flex items-center gap-2.5 text-xs text-sage-deep mb-4 tabular-nums">
                <span>Story {leadStory.issueNumber}</span>
                <span aria-hidden="true" className="text-champagne">·</span>
                <span>{leadStory.category}</span>
                <span aria-hidden="true" className="text-champagne">·</span>
                <span className="text-ink-soft">{leadStory.readTime}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenStory(leadStory)}
                className="text-left cursor-pointer"
              >
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-ink group-hover:text-sage-deep leading-[1.08] mb-5 transition-colors duration-200">
                  {leadStory.title}
                </h3>
              </button>

              <p className="text-base text-ink-muted leading-relaxed mb-7">
                {leadStory.intro}
              </p>

              <p className="font-display italic text-lg sm:text-xl text-ink/80 leading-snug mb-8 pl-0">
                {leadStory.pullQuote}
              </p>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenStory(leadStory)}
                  className="champagne-link inline-flex items-center gap-2.5 min-h-[44px] sm:min-h-0 sm:pb-1 text-sm font-medium text-sage-deep hover:text-ink border-b border-sage/35 transition-colors cursor-pointer"
                >
                  <span>Discover Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Asymmetric 3-Story Magazine Row (Stories 02, 03 staggered, 04) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-11 pt-14 sm:pt-16 items-start">
          {secondaryStories.map((story, idx) => (
            <Reveal
              key={story.id}
              delayMs={idx * 80}
              className={idx === 1 ? 'md:mt-10 lg:mt-12' : ''}
            >
              <article className="group flex flex-col h-full">
                <button
                  type="button"
                  onClick={() => onOpenStory(story)}
                  aria-label={`Discover story: ${story.title}`}
                  className="block w-full mb-5 sm:mb-6 text-left cursor-pointer"
                >
                  <div className="p-2 bg-ivory border border-stone-line group-hover:border-champagne transition-colors duration-300">
                    <div
                      className={`w-full overflow-hidden bg-sand ${
                        idx === 1 ? 'aspect-[4/3] md:aspect-[4/5]' : 'aspect-[4/3]'
                      }`}
                    >
                      <EditorialImage
                        src={story.image}
                        alt={story.imageAlt}
                        fallbackTitle={story.title}
                        containerClassName="w-full h-full"
                        className="group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2 text-xs text-sage-deep mb-2.5 tabular-nums">
                  <span>{story.issueNumber}</span>
                  <span aria-hidden="true" className="text-champagne">·</span>
                  <span>{story.category}</span>
                  <span aria-hidden="true" className="text-champagne">·</span>
                  <span className="text-ink-soft">{story.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenStory(story)}
                  className="text-left cursor-pointer"
                >
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-ink group-hover:text-sage-deep leading-snug mb-3 transition-colors duration-200">
                    {story.title}
                  </h3>
                </button>

                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed mb-6 flex-1">
                  {story.intro}
                </p>

                <div className="pt-3 border-t border-stone-line/90">
                  <button
                    type="button"
                    onClick={() => onOpenStory(story)}
                    className="champagne-link inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 sm:py-1 text-xs sm:text-sm font-medium text-sage-deep hover:text-ink transition-colors cursor-pointer"
                  >
                    <span>Discover Story</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
