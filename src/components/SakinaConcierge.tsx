import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  ConciergeBell,
  Copy,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  BRAND,
  formatMad,
  PRODUCTS,
  RITUALS,
} from '../data/maisonData';
import { ROOM_SUITES } from '../data/roomsData';
import { JOURNAL_STORIES, JournalStory } from '../data/journalData';
import { BookingContext } from './ModalsAndDrawers';
import { EightPointEmblem } from './GeometricMark';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface RecommendationCard {
  key: string;
  kind: 'Treatment' | 'Suite Concept' | 'Product' | 'Journal';
  title: string;
  meta: string;
  image: string;
  actionLabel: string;
  ritualId?: string;
  href?: string;
  story?: JournalStory;
}

interface SakinaConciergeProps {
  isOpen: boolean;
  prefillPrompt: string | null;
  onOpen: () => void;
  onClose: () => void;
  onClearPrefill: () => void;
  onOpenBooking: (ritualId?: string, context?: BookingContext) => void;
  onOpenStory: (story: JournalStory) => void;
}

const STARTER_PROMPTS = [
  'Which treatment suits deep relaxation?',
  'What are the sample hammam prices?',
  'Tell me about the suite concepts',
  'How do I send a WhatsApp inquiry?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: `Welcome to ${BRAND.name}. I am your portfolio demo concierge — I can help you explore our sample treatments, MAD demo pricing, suite previews, apothecary objects, and journal stories.`,
};

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Match real website items mentioned inside a concierge reply without inventing anything
function extractRecommendations(replyText: string): RecommendationCard[] {
  const lower = replyText.toLowerCase();
  const matches: RecommendationCard[] = [];

  for (const r of RITUALS) {
    if (lower.includes(r.title.toLowerCase())) {
      matches.push({
        key: `ritual:${r.id}`,
        kind: 'Treatment',
        title: r.title,
        meta: `${r.durationMinutes} min · ${formatMad(r.priceMad)}`,
        image: r.image,
        actionLabel: 'Reserve',
        ritualId: r.id,
      });
    }
  }

  for (const s of ROOM_SUITES) {
    if (lower.includes(s.name.toLowerCase())) {
      matches.push({
        key: `room:${s.id}`,
        kind: 'Suite Concept',
        title: s.name,
        meta: `${s.viewpoints.length} viewpoints · Demo preview`,
        image: s.viewpoints[0].image,
        actionLabel: 'Explore',
        href: '#rooms',
      });
    }
  }

  for (const p of PRODUCTS) {
    if (lower.includes(p.name.toLowerCase())) {
      matches.push({
        key: `product:${p.id}`,
        kind: 'Product',
        title: p.name,
        meta: `${p.volume} · ${formatMad(p.priceMad)}`,
        image: p.image,
        actionLabel: 'View',
        href: '#our-products',
      });
    }
  }

  for (const story of JOURNAL_STORIES) {
    if (lower.includes(story.title.toLowerCase())) {
      matches.push({
        key: `story:${story.id}`,
        kind: 'Journal',
        title: story.title,
        meta: `${story.category} · ${story.readTime}`,
        image: story.image,
        actionLabel: 'Read',
        story,
      });
    }
  }

  return matches.slice(0, 3);
}

export function SakinaConcierge({
  isOpen,
  prefillPrompt,
  onOpen,
  onClose,
  onClearPrefill,
  onOpenBooking,
  onOpenStory,
}: SakinaConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPayload, setLastFailedPayload] = useState<ChatMessage[] | null>(
    null
  );
  const [showWhatsappPreview, setShowWhatsappPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, error, isOpen]);

  const sendConversation = async (nextHistory: ChatMessage[]) => {
    setLoading(true);
    setError(null);
    setLastFailedPayload(null);

    const payloadMessages = nextHistory
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            'Unable to reach Sakina AI Concierge right now. Please try again.'
        );
      }

      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: 'model', text: data.reply! },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach Sakina AI Concierge right now.';
      setError(msg);
      setLastFailedPayload(nextHistory);
    } finally {
      setLoading(false);
    }
  };

  const handleSendText = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;
    const userMessage: ChatMessage = {
      id: makeId(),
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setShowWhatsappPreview(false);
    void sendConversation(nextHistory);
  };

  useEffect(() => {
    if (isOpen && prefillPrompt) {
      const text = prefillPrompt;
      onClearPrefill();
      handleSendText(text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, prefillPrompt]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendText(input);
  };

  const handleRetry = () => {
    if (!lastFailedPayload || loading) return;
    void sendConversation(lastFailedPayload);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setError(null);
    setLastFailedPayload(null);
    setShowWhatsappPreview(false);
    setInput('');
  };

  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === 'user')?.text;

  const whatsappDemoText = lastUserMessage
    ? `Hello ${BRAND.name} (Portfolio Demo Inquiry), I would like to ask about: "${lastUserMessage}".`
    : `Hello ${BRAND.name} (Portfolio Demo Inquiry), I would like to inquire about your sample Moroccan spa treatments.`;

  const handleCopyWhatsapp = async () => {
    try {
      await navigator.clipboard.writeText(whatsappDemoText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const jumpToSection = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCardAction = (card: RecommendationCard) => {
    if (card.ritualId) {
      onClose();
      onOpenBooking(card.ritualId, {
        sourceLabel: 'Sakina AI Concierge',
        summary: `Recommended during your concierge inquiry: ${card.title}`,
      });
      return;
    }
    if (card.story) {
      onClose();
      onOpenStory(card.story);
      return;
    }
    if (card.href) {
      jumpToSection(card.href);
    }
  };

  const handleFooterBooking = () => {
    onClose();
    onOpenBooking(
      undefined,
      lastUserMessage
        ? {
            sourceLabel: 'Sakina AI Concierge',
            summary: lastUserMessage,
          }
        : undefined
    );
  };

  return (
    <>
      {/* Compact Floating Circular Concierge Launcher */}
      {!isOpen && (
        <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 sm:bottom-8 sm:right-8 z-40 flex items-center gap-2.5 pointer-events-none group/launcher">
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-ivory/95 backdrop-blur-[6px] border border-champagne/45 shadow-[0_6px_18px_-8px_rgba(48,43,37,0.16)] text-[11px] font-medium tracking-[0.06em] text-ink whitespace-nowrap opacity-0 translate-x-1.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/launcher:opacity-100 group-hover/launcher:translate-x-0 group-focus-within/launcher:opacity-100 group-focus-within/launcher:translate-x-0"
          >
            Concierge
          </span>

          <button
            type="button"
            onClick={onOpen}
            aria-label="Open Sakina AI Concierge"
            className="pointer-events-auto relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-sage text-ivory border border-champagne/70 shadow-[0_8px_22px_-8px_rgba(48,43,37,0.24)] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-sage-deep hover:border-champagne hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-8px_rgba(48,43,37,0.3)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-champagne cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] rounded-full border border-champagne-soft/35 transition-colors duration-300 group-hover/launcher:border-champagne-soft/60"
            />
            <ConciergeBell
              strokeWidth={1.45}
              className="w-[19px] h-[19px] sm:w-5 sm:h-5 text-ivory transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/launcher:scale-[1.06] group-hover/launcher:-translate-y-px"
            />
          </button>
        </div>
      )}

      {/* Slide-Over AI Concierge Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Sakina AI Concierge"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-md h-[100dvh] bg-ivory border-l border-stone-line flex flex-col shadow-[-18px_0_48px_-28px_rgba(48,43,37,0.28)]"
          >
            {/* Header */}
            <header className="px-5 sm:px-6 py-4 sm:py-5 border-b border-stone-line bg-mist/60 flex items-start justify-between gap-4 shrink-0">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-sage-mist border border-champagne/50 flex items-center justify-center shrink-0 mt-0.5">
                  <EightPointEmblem className="w-4 h-4 text-sage-deep" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-ink leading-tight">
                    Sakina AI Concierge
                  </h2>
                  <p className="text-[11px] tracking-[0.08em] text-ink-soft mt-0.5">
                    Demo guide · Grounded in website details
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    aria-label="Restart conversation"
                    onClick={handleResetChat}
                    className="w-10 h-10 flex items-center justify-center text-ink-soft hover:text-ink cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close concierge"
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center text-ink-soft hover:text-ink cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Quick Section Navigation Strip */}
            <div className="px-5 sm:px-6 py-2.5 border-b border-stone-line/70 bg-ivory flex items-center gap-4 text-xs text-ink-muted overflow-x-auto no-scrollbar shrink-0">
              <button
                type="button"
                onClick={() => jumpToSection('#treatments')}
                className="champagne-link hover:text-ink whitespace-nowrap cursor-pointer"
              >
                Treatments
              </button>
              <button
                type="button"
                onClick={() => jumpToSection('#rooms')}
                className="champagne-link hover:text-ink whitespace-nowrap cursor-pointer"
              >
                Explore Rooms
              </button>
              <button
                type="button"
                onClick={() => jumpToSection('#experience')}
                className="champagne-link hover:text-ink whitespace-nowrap cursor-pointer"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => jumpToSection('#journal')}
                className="champagne-link hover:text-ink whitespace-nowrap cursor-pointer"
              >
                Journal
              </button>
            </div>

            {/* Conversation Stream */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const recs =
                  !isUser && msg.id !== 'welcome'
                    ? extractRecommendations(msg.text)
                    : [];

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-[11px] tracking-[0.08em] text-ink-soft mb-1 px-1">
                      {isUser ? 'You' : 'Sakina Concierge'}
                    </span>
                    <div
                      className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-sand/85 text-ink border border-stone-line'
                          : 'bg-ivory text-ink border border-champagne/55 shadow-[0_6px_18px_-14px_rgba(48,43,37,0.2)]'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Clickable Recommendation Cards */}
                    {recs.length > 0 && (
                      <div className="mt-2.5 w-full max-w-[92%] space-y-2">
                        {recs.map((card) => (
                          <button
                            key={card.key}
                            type="button"
                            onClick={() => handleCardAction(card)}
                            className="w-full text-left flex items-center gap-3 p-2.5 bg-mist/70 border border-stone-line hover:border-sage transition-colors cursor-pointer group"
                          >
                            <img
                              src={card.image}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="w-12 h-12 object-cover shrink-0 bg-sand"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-[10px] tracking-[0.12em] uppercase text-sage-deep">
                                {card.kind}
                              </p>
                              <p className="font-display text-base text-ink leading-tight truncate">
                                {card.title}
                              </p>
                              <p className="text-[11px] text-ink-soft truncate tabular-nums">
                                {card.meta}
                              </p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sage-deep group-hover:text-ink shrink-0 pr-1">
                              <span>{card.actionLabel}</span>
                              {card.story ? (
                                <BookOpen className="w-3 h-3" />
                              ) : (
                                <ArrowRight className="w-3 h-3" />
                              )}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Starter Prompts (shown before first user turn) */}
              {messages.length === 1 && !loading && (
                <div className="pt-2">
                  <p className="text-[11px] tracking-[0.12em] text-sage-deep uppercase mb-2.5">
                    Suggested questions
                  </p>
                  <div className="flex flex-col gap-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSendText(prompt)}
                        className="text-left min-h-[42px] px-3.5 py-2 bg-mist/60 border border-stone-line text-xs text-ink hover:border-sage hover:bg-sage-mist/40 transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="flex flex-col items-start">
                  <span className="text-[11px] tracking-[0.08em] text-ink-soft mb-1 px-1">
                    Sakina Concierge
                  </span>
                  <div className="px-4 py-3 bg-ivory border border-champagne/55 text-xs text-ink-muted inline-flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border border-sage border-t-transparent rounded-full animate-spin" />
                    <span>Preparing your response…</span>
                  </div>
                </div>
              )}

              {/* Real API Error Display (no fake fallback) */}
              {error && (
                <div
                  role="alert"
                  className="p-3.5 bg-terracotta/10 border border-terracotta/40 text-xs text-terracotta-deep leading-relaxed space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                  {lastFailedPayload && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="text-xs font-medium underline underline-offset-4 cursor-pointer"
                    >
                      Try again
                    </button>
                  )}
                </div>
              )}

              {/* Demo WhatsApp Inquiry Preview */}
              {showWhatsappPreview && (
                <div className="p-4 bg-sage-mist/55 border border-stone-line space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-sage-deep">
                      {BRAND.whatsappLabel} Inquiry Preview
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowWhatsappPreview(false)}
                      className="text-ink-soft hover:text-ink cursor-pointer"
                      aria-label="Hide WhatsApp preview"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-ink leading-relaxed bg-ivory p-3 border border-stone-line">
                    {whatsappDemoText}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-ink-soft tabular-nums">
                      {BRAND.phone} (fictional demo number)
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyWhatsapp}
                      className="min-h-[36px] px-3 bg-ivory border border-stone-line text-xs text-ink inline-flex items-center gap-1.5 hover:border-sage cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-sage-deep" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Footer Actions + Input Composer */}
            <div className="border-t border-stone-line bg-mist/45 px-5 sm:px-6 pt-3 pb-4 sm:pb-5 shrink-0 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleFooterBooking}
                  className="min-h-[40px] px-3 bg-sage text-ivory text-xs font-medium hover:bg-sage-deep transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Booking Form
                </button>
                <button
                  type="button"
                  onClick={() => setShowWhatsappPreview((prev) => !prev)}
                  className="min-h-[40px] px-3 border border-stone-line bg-ivory text-ink text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:border-sage hover:text-sage-deep transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-sage shrink-0" />
                  <span>{BRAND.whatsappLabel}</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex items-stretch gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about treatments, rooms, or prices…"
                  maxLength={1000}
                  disabled={loading}
                  className="flex-1 min-w-0 min-h-[46px] px-3.5 bg-ivory border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/70 focus:border-sage transition-colors disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="w-12 min-h-[46px] bg-sage text-ivory flex items-center justify-center hover:bg-sage-deep disabled:opacity-45 transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <p className="text-[11px] text-ink-soft leading-snug text-center">
                Portfolio demo only — sample MAD prices, no real bookings or live
                availability.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
