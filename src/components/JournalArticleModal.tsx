import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { JOURNAL_STORIES, JournalStory } from '../data/journalData';
import { EditorialImage, ZelligeDivider } from './GeometricMark';

export function JournalArticleModal({
  story,
  onClose,
  onSelectStory,
}: {
  story: JournalStory | null;
  onClose: () => void;
  onSelectStory: (story: JournalStory) => void;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!story) return;
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [story]);

  useEffect(() => {
    if (!story) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [story, onClose]);

  if (!story) return null;

  const currentIdx = JOURNAL_STORIES.findIndex((s) => s.id === story.id);
  const prevStory =
    JOURNAL_STORIES[
      (currentIdx - 1 + JOURNAL_STORIES.length) % JOURNAL_STORIES.length
    ];
  const nextStory = JOURNAL_STORIES[(currentIdx + 1) % JOURNAL_STORIES.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-ink/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="journal-article-title"
      onClick={onClose}
    >
      <div
        ref={scrollRef}
        className="animate-hero-rise-1 relative w-full max-w-4xl max-h-[94svh] overflow-y-auto bg-[#f7f1e8] border-t sm:border border-stone-line"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top sticky editorial bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 h-14 sm:h-16 bg-[#f7f1e8]/95 backdrop-blur-md border-b border-stone-line">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] text-sage-deep truncate">
            <span>The Sakina Journal</span>
            <span aria-hidden="true" className="text-champagne">·</span>
            <span className="tabular-nums text-ink-soft">{story.issueNumber}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close journal article"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-ink hover:text-sage-deep transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Article Header */}
        <div className="max-w-3xl mx-auto px-5 sm:px-10 pt-10 sm:pt-14 pb-8 sm:pb-10 text-center">
          <p className="text-xs tracking-[0.16em] text-sage-deep mb-4 tabular-nums">
            {story.category} · {story.readTime}
          </p>

          <h2
            id="journal-article-title"
            className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-normal text-ink leading-[1.08] mb-5"
          >
            {story.title}
          </h2>

          <p className="font-display italic text-xl sm:text-2xl text-ink-muted leading-snug max-w-2xl mx-auto">
            {story.subtitle}
          </p>
        </div>

        {/* Full-Width Editorial Photography */}
        <div className="px-5 sm:px-10 mb-10 sm:mb-12">
          <div className="p-2 bg-ivory border border-stone-line">
            <div className="aspect-[16/10] w-full overflow-hidden bg-sand">
              <EditorialImage
                src={story.image}
                alt={story.imageAlt}
                fallbackTitle={story.title}
                containerClassName="w-full h-full"
              />
            </div>
          </div>
          <p className="text-xs text-ink-soft mt-3 text-center">
            {story.locationNote}
          </p>
        </div>

        {/* Readable Magazine Prose */}
        <article className="max-w-2xl mx-auto px-6 sm:px-10 pb-12 sm:pb-16">
          <p className="text-base sm:text-lg text-ink leading-relaxed mb-8 first-letter:font-display first-letter:text-5xl first-letter:float-left first-letter:leading-[0.85] first-letter:mr-3 first-letter:mt-1 first-letter:text-sage-deep">
            {story.paragraphs[0]}
          </p>

          <blockquote className="my-10 sm:my-12 py-6 border-y border-champagne/45 text-center">
            <p className="font-display italic text-2xl sm:text-[1.7rem] text-ink leading-snug">
              {story.pullQuote}
            </p>
          </blockquote>

          <div className="space-y-6 text-base text-ink-muted leading-[1.8]">
            {story.paragraphs.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <ZelligeDivider className="my-10 sm:my-12" />

          <p className="text-xs text-ink-soft text-center leading-relaxed">
            {story.closingNote}
          </p>
        </article>

        {/* Previous / Next Story Navigation */}
        <div className="border-t border-stone-line bg-ivory grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-stone-line">
          <button
            type="button"
            onClick={() => onSelectStory(prevStory)}
            className="p-6 sm:p-7 text-left hover:bg-mist/70 transition-colors cursor-pointer group"
          >
            <span className="inline-flex items-center gap-2 text-xs text-ink-soft mb-2">
              <ArrowLeft className="w-3.5 h-3.5 text-sage transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Previous Story</span>
            </span>
            <p className="font-display text-xl text-ink group-hover:text-sage-deep transition-colors">
              {prevStory.title}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectStory(nextStory)}
            className="p-6 sm:p-7 text-left sm:text-right hover:bg-mist/70 transition-colors cursor-pointer group"
          >
            <span className="inline-flex items-center gap-2 text-xs text-ink-soft mb-2 sm:justify-end">
              <span>Next Story</span>
              <ArrowRight className="w-3.5 h-3.5 text-sage transition-transform duration-200 group-hover:translate-x-1" />
            </span>
            <p className="font-display text-xl text-ink group-hover:text-sage-deep transition-colors">
              {nextStory.title}
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
