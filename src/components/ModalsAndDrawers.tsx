import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { BRAND, formatMad, RITUALS, RitualItem } from '../data/maisonData';
import { EditorialImage } from './GeometricMark';

const TIME_SLOTS = ['09:30', '11:00', '13:30', '15:30', '17:30', '19:00'];

export function RitualDetailModal({
  ritual,
  onClose,
  onReserve,
}: {
  ritual: RitualItem | null;
  onClose: () => void;
  onReserve: (ritualId: string) => void;
}) {
  useEffect(() => {
    if (!ritual) return;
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
  }, [ritual, onClose]);

  if (!ritual) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-ink/38 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ritual-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-hero-rise-1 relative w-full max-w-2xl max-h-[92svh] overflow-y-auto bg-ivory border-t sm:border border-stone-line"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close treatment details"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 bg-ivory/95 text-ink hover:text-sage-deep border border-stone-line flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] sm:aspect-[16/9] w-full bg-sand">
          <EditorialImage
            src={ritual.image}
            alt={ritual.imageAlt}
            fallbackTitle={ritual.title}
            containerClassName="w-full h-full"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex items-center gap-2 text-xs text-terracotta mb-2 tabular-nums">
            <span>{ritual.index}</span>
            <span aria-hidden="true">·</span>
            <span>{ritual.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-ink-soft">{ritual.durationMinutes} min</span>
          </div>

          <h2
            id="ritual-modal-title"
            className="font-display text-3xl sm:text-4xl font-normal text-ink mb-4"
          >
            {ritual.title}
          </h2>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-7 sm:mb-8">
            {ritual.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-8 border-t border-stone-line pt-6 sm:pt-7 mb-7 sm:mb-8">
            <div>
              <h3 className="text-xs tracking-[0.1em] text-ink-soft font-sans font-medium mb-3">
                Sensory Sequence
              </h3>
              <ol className="space-y-2 text-sm text-ink">
                {ritual.steps.map((step, i) => (
                  <li key={step} className="flex items-baseline gap-2.5">
                    <span className="text-xs text-terracotta tabular-nums shrink-0">
                      0{i + 1}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-xs tracking-[0.1em] text-ink-soft font-sans font-medium mb-3">
                Pure Botanicals
              </h3>
              <ul className="space-y-2 text-sm text-ink">
                {ritual.botanicals.map((botanical) => (
                  <li key={botanical} className="leading-snug">
                    {botanical}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-line pt-6">
            <div className="tabular-nums">
              <p className="text-xs text-ink-soft">Sample Tariff (Demo)</p>
              <p className="font-display text-2xl text-ink">
                {formatMad(ritual.priceMad)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onReserve(ritual.id)}
              className="w-full sm:w-auto min-h-[48px] px-7 bg-sage text-ivory text-sm font-medium hover:bg-sage-deep transition-colors cursor-pointer whitespace-nowrap"
            >
              Reserve This Treatment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface BookingContext {
  sourceLabel: string;
  summary: string;
  items?: string[];
}

interface BookingSummary {
  reference: string;
  treatmentTitle: string;
  date: string;
  time: string;
  guests: number;
  guestName: string;
  contact: string;
  totalMad: number;
  context?: BookingContext | null;
}

export function ReservationDrawer({
  isOpen,
  initialRitualId,
  bookingContext,
  onClearContext,
  onClose,
}: {
  isOpen: boolean;
  initialRitualId: string;
  bookingContext?: BookingContext | null;
  onClearContext?: () => void;
  onClose: () => void;
}) {
  const [ritualId, setRitualId] = useState(initialRitualId);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('11:00');
  const [guests, setGuests] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingSummary | null>(null);

  useEffect(() => {
    if (isOpen) {
      setRitualId(initialRitualId || RITUALS[0].id);
      setConfirmation(null);
      setError('');
      if (bookingContext?.summary) {
        const extra =
          bookingContext.items && bookingContext.items.length > 0
            ? ` (${bookingContext.items.join(', ')})`
            : '';
        setNote(`${bookingContext.summary}${extra}`);
      } else {
        setNote('');
      }
    }
  }, [isOpen, initialRitualId, bookingContext]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTreatment =
    RITUALS.find((r) => r.id === ritualId) || RITUALS[0];
  const totalMad = selectedTreatment.priceMad * guests;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !contact.trim()) {
      setError('Please enter your name and your email or phone number.');
      return;
    }
    if (!date) {
      setError('Please select a preferred date.');
      return;
    }

    setConfirmation({
      reference: `DS-${Math.floor(1000 + Math.random() * 9000)}`,
      treatmentTitle: selectedTreatment.title,
      date,
      time,
      guests,
      guestName: guestName.trim(),
      contact: contact.trim(),
      totalMad,
      context: bookingContext || null,
    });
    setError('');
    setGuestName('');
    setContact('');
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a treatment"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-[100dvh] bg-ivory border-l border-stone-line flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Airy Sand Beige Drawer Header */}
        <div className="px-5 sm:px-8 py-5 sm:py-6 bg-mist border-b border-stone-line flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs tracking-[0.18em] text-sage-deep">
              {BRAND.name}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-ink">
              Reserve a Treatment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation drawer"
            className="w-11 h-11 -mr-2 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Single-screen intuitive booking flow */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-7 pb-10">
          {confirmation ? (
            <div className="py-6 sm:py-8">
              <div className="w-11 h-11 bg-sage text-ivory flex items-center justify-center mb-5">
                <Check className="w-5 h-5" />
              </div>
              <p className="text-xs tracking-[0.12em] text-terracotta mb-2 tabular-nums">
                Demo Confirmation · {confirmation.reference}
              </p>
              <h3 className="font-display text-3xl text-ink mb-3">
                Preview Only — No Appointment Booked
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-8">
                This is a fictional portfolio demonstration. No real appointment has been
                booked for {confirmation.guestName}, and your details were not sent or
                stored anywhere.
              </p>

              <dl className="space-y-3 border-y border-stone-line py-5 text-sm mb-8">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">Sample Treatment</dt>
                  <dd className="text-ink font-medium text-right">
                    {confirmation.treatmentTitle}
                  </dd>
                </div>
                {confirmation.context && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-soft">{confirmation.context.sourceLabel}</dt>
                    <dd className="text-ink text-right max-w-[60%]">
                      {confirmation.context.summary}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 tabular-nums">
                  <dt className="text-ink-soft">Selected Date & Time</dt>
                  <dd className="text-ink text-right">
                    {confirmation.date} at {confirmation.time}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">Guests</dt>
                  <dd className="text-ink">
                    {confirmation.guests}{' '}
                    {confirmation.guests === 1 ? 'Guest' : 'Guests'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-3 border-t border-stone-line tabular-nums">
                  <dt className="text-ink-soft">Sample Total (Demo)</dt>
                  <dd className="text-ink font-medium">
                    {formatMad(confirmation.totalMad)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[50px] bg-sage text-ivory text-sm font-medium hover:bg-sage-deep transition-colors cursor-pointer"
              >
                Close Demo Preview
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
              {bookingContext && (
                <div className="p-4 bg-sage-mist/55 border border-champagne/55 text-xs space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="tracking-[0.08em] text-sage-deep uppercase font-medium">
                      Included from {bookingContext.sourceLabel}
                    </p>
                    {onClearContext && (
                      <button
                        type="button"
                        onClick={() => {
                          onClearContext();
                          setNote('');
                        }}
                        className="text-ink-soft hover:text-ink cursor-pointer"
                        aria-label="Remove attached selection"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="text-ink leading-relaxed">{bookingContext.summary}</p>
                  {bookingContext.items && bookingContext.items.length > 0 && (
                    <p className="text-ink-muted leading-relaxed">
                      {bookingContext.items.join(' · ')}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-treatment"
                  className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                >
                  Treatment
                </label>
                <select
                  id="booking-treatment"
                  value={ritualId}
                  onChange={(e) => setRitualId(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-ivory border border-stone-line text-base sm:text-sm text-ink focus:border-sage"
                >
                  {RITUALS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title} — {item.durationMinutes} min ({formatMad(item.priceMad)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                  >
                    Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-h-[48px] px-3.5 py-2.5 bg-ivory border border-stone-line text-base sm:text-sm text-ink tabular-nums focus:border-sage"
                  />
                </div>

                <div>
                  <span className="block text-xs tracking-[0.06em] text-ink-soft mb-2">
                    Guests
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-sand min-h-[48px]">
                    {[1, 2].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`min-h-[40px] text-xs font-medium transition-colors cursor-pointer ${
                          guests === count
                            ? 'bg-ivory text-sage-deep shadow-xs'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {count === 1 ? '1 Guest' : '2 Guests'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-xs tracking-[0.06em] text-ink-soft mb-2">
                  Preferred Time
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`min-h-[44px] text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                        time === slot
                          ? 'bg-sage text-ivory border-sage'
                          : 'border-stone-line text-ink hover:border-sage/60'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Amira Idrissi"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-transparent border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/60 focus:border-sage"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-contact"
                  className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                >
                  Phone or Email
                </label>
                <input
                  id="booking-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="hello@darsakina.example"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-transparent border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/60 focus:border-sage"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-note"
                  className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                >
                  Optional Note
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Demo preferences or optional notes..."
                  className="w-full px-3.5 py-2.5 bg-transparent border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/60 focus:border-sage resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-terracotta-deep">
                  {error}
                </p>
              )}

              <div className="border-t border-stone-line pt-5">
                <div className="flex items-center justify-between gap-4 mb-2 tabular-nums">
                  <span className="text-xs tracking-[0.06em] text-ink-soft">
                    Sample Total (Demo)
                  </span>
                  <span className="font-display text-2xl text-ink">
                    {formatMad(totalMad)}
                  </span>
                </div>

                <p className="text-xs text-ink-soft mb-4 leading-relaxed">
                  Portfolio demo only: submitting previews a confirmation without booking a
                  real appointment or sending your data.
                </p>

                <button
                  type="submit"
                  className="w-full min-h-[50px] bg-sage text-ivory text-sm font-medium hover:bg-sage-deep transition-colors cursor-pointer"
                >
                  Submit Demo Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
