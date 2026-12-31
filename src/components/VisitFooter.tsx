import { FormEvent, useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/maisonData';
import { EightPointEmblem, Reveal, ZelligeDivider } from './GeometricMark';

export function VisitFooter({
  onReserveClick,
}: {
  onReserveClick: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please provide both your name and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <section
        id="contact"
        className="py-20 sm:py-24 lg:py-32 bg-mist border-t border-stone-line"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
              {/* Contact Details + Mobile-friendly Demo WhatsApp & Booking actions */}
              <div className="lg:col-span-5">
                <p className="text-xs tracking-[0.18em] text-terracotta mb-3">
                  Contact
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-ink leading-[1.08] mb-5 sm:mb-6">
                  Step Into Calm
                </h2>
                <p className="text-base text-ink-muted leading-relaxed mb-8 sm:mb-10">
                  Sample contact details for this fictional Luxury Moroccan Spa & Hammam
                  concept in Marrakech, Morocco.
                </p>

                <dl className="space-y-5 sm:space-y-6 border-t border-champagne/45 pt-7 sm:pt-8 text-sm mb-8">
                  <div>
                    <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1">
                      Location
                    </dt>
                    <dd className="text-ink text-base sm:text-sm">
                      {BRAND.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1">
                      Hours (Demo)
                    </dt>
                    <dd className="text-ink tabular-nums text-base sm:text-sm">
                      Daily, {BRAND.hours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1">
                      {BRAND.whatsappLabel}
                    </dt>
                    <dd className="text-ink tabular-nums text-base sm:text-sm">
                      {BRAND.phone} (Demo Only)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.1em] text-ink-soft mb-1">
                      Email
                    </dt>
                    <dd className="text-ink text-base sm:text-sm break-all">
                      {BRAND.email}
                    </dd>
                  </div>
                </dl>

                {/* Mobile-friendly action buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onReserveClick}
                    className="w-full sm:w-auto min-h-[50px] px-7 bg-sage text-ivory text-sm font-medium tracking-[0.02em] hover:bg-sage-deep transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reserve a Treatment
                  </button>
                  <button
                    type="button"
                    onClick={() => setWhatsappNotice((prev) => !prev)}
                    className="w-full sm:w-auto min-h-[50px] px-6 border border-stone-line bg-ivory text-ink text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-sage hover:text-sage-deep transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-sage shrink-0" />
                    <span>{BRAND.whatsappLabel}</span>
                  </button>
                </div>

                {whatsappNotice && (
                  <p
                    role="status"
                    className="mt-4 p-4 bg-ivory border border-champagne/45 text-xs text-ink-muted leading-relaxed"
                  >
                    Portfolio demo only: WhatsApp messaging is disabled and {BRAND.phone} is
                    a fictional placeholder number.
                  </p>
                )}
              </div>

              {/* Airy Warm Ivory Private Inquiry Form */}
              <div className="lg:col-span-7 bg-ivory p-6 sm:p-8 lg:p-12 border border-stone-line shadow-[0_18px_44px_-32px_rgba(48,43,37,0.18)]">
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-ink mb-2">
                  Private Inquiry (Demo Form)
                </h3>
                <p className="text-sm text-ink-muted mb-7 sm:mb-8">
                  Preview the inquiry experience below. No information is transmitted or
                  stored anywhere.
                </p>

                {submitted ? (
                  <div className="py-10 px-6 bg-sage-mist/60 border border-stone-line text-center">
                    <div className="w-11 h-11 mx-auto mb-4 bg-sage text-ivory flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-2xl text-ink mb-2">
                      Demo Confirmation
                    </h4>
                    <p className="text-sm text-ink-muted max-w-md mx-auto mb-6">
                      This is a portfolio demonstration for {BRAND.name}. No real message
                      was sent and your details were not stored.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="min-h-[44px] px-4 text-xs font-medium text-sage-deep border-b border-sage cursor-pointer"
                    >
                      Reset Demo Form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Salma Benali"
                          className="w-full min-h-[48px] px-3.5 py-2.5 bg-transparent border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/60 focus:border-sage transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="hello@darsakina.example"
                          className="w-full min-h-[48px] px-3.5 py-2.5 bg-transparent border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/60 focus:border-sage transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs tracking-[0.06em] text-ink-soft mb-2"
                      >
                        How may we welcome you?
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Preferred dates, treatment interests, or optional notes..."
                        className="w-full px-3.5 py-3 bg-transparent border border-stone-line text-base sm:text-sm text-ink placeholder:text-ink-soft/60 focus:border-sage transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-terracotta-deep">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto min-h-[50px] px-7 bg-sage text-ivory text-sm font-medium hover:bg-sage-deep transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Send Demo Inquiry
                      </button>

                      <button
                        type="button"
                        onClick={onReserveClick}
                        className="champagne-link min-h-[44px] sm:min-h-0 inline-flex items-center justify-center sm:justify-start text-xs font-medium text-ink-muted hover:text-ink sm:pb-0.5 cursor-pointer whitespace-nowrap self-center sm:self-auto"
                      >
                        Or book a treatment directly
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Airy Sand Beige Footer (zero dark brown or black backgrounds) */}
      <footer className="bg-sand zellige-soft text-ink pt-16 sm:pt-20 pb-24 sm:pb-28 border-t border-champagne/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 sm:gap-12 pb-12 sm:pb-14">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 mb-4">
                <EightPointEmblem className="w-5 h-5 text-champagne shrink-0" />
                <span className="font-display text-2xl tracking-[0.2em] text-ink">
                  {BRAND.name}
                </span>
              </div>
              <p className="text-xs tracking-[0.18em] text-sage-deep mb-4">
                {BRAND.descriptor}
              </p>
              <p className="font-display italic text-xl text-ink-muted">
                {BRAND.tagline}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16 text-sm">
              <div>
                <p className="text-xs tracking-[0.12em] text-ink-soft mb-4">
                  Explore
                </p>
                <ul className="space-y-3 text-ink-muted">
                  <li>
                    <a
                      href="#treatments"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Treatments
                    </a>
                  </li>
                  <li>
                    <a
                      href="#the-riad"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      The Riad
                    </a>
                  </li>
                  <li>
                    <a
                      href="#rooms"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Explore Rooms
                    </a>
                  </li>
                  <li>
                    <a
                      href="#guest-portal"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Guest Portal
                    </a>
                  </li>
                  <li>
                    <a
                      href="#experience"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Experience
                    </a>
                  </li>
                  <li>
                    <a
                      href="#our-products"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Our Products
                    </a>
                  </li>
                  <li>
                    <a
                      href="#journal"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Journal
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="champagne-link inline-flex items-center min-h-[36px] sm:min-h-0 hover:text-ink transition-colors"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-[0.12em] text-ink-soft mb-4">
                  Contact (Demo)
                </p>
                <ul className="space-y-2.5 text-ink-muted">
                  <li>{BRAND.businessType}</li>
                  <li>{BRAND.location}</li>
                  <li className="tabular-nums">
                    {BRAND.whatsappLabel}: {BRAND.phone}
                  </li>
                  <li className="break-all">{BRAND.email}</li>
                </ul>
              </div>
            </div>
          </div>

          <ZelligeDivider className="mb-8" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-soft">
            <p>
              © {new Date().getFullYear()} {BRAND.name} — {BRAND.businessType}.
            </p>
            <p>Portfolio Concept – Demo Website</p>
          </div>
        </div>
      </footer>
    </>
  );
}
