import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/maisonData';

const NAV_LINKS = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'The Riad', href: '#the-riad' },
  { label: 'Our Products', href: '#our-products' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

const MOBILE_NAV_LINKS = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'The Riad', href: '#the-riad' },
  { label: 'Explore Rooms', href: '#rooms' },
  { label: 'Guest Portal', href: '#guest-portal' },
  { label: 'Sakina Experience', href: '#experience' },
  { label: 'Our Products', href: '#our-products' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onReserveClick }: { onReserveClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-ivory/94 backdrop-blur-md border-b border-stone-line text-ink'
          : 'bg-gradient-to-b from-ivory/88 via-ivory/50 to-transparent text-ink border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-5 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg sm:text-xl lg:text-2xl font-medium tracking-[0.14em] sm:tracking-[0.2em] text-ink hover:text-sage-deep whitespace-nowrap shrink-0 transition-colors duration-200"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-4 lg:gap-8 text-sm font-normal"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="champagne-link whitespace-nowrap shrink-0 py-1.5 text-ink/82 hover:text-ink transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button + mobile hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReserveClick();
            }}
            className="px-4 sm:px-6 min-h-[40px] sm:min-h-[42px] text-xs sm:text-sm font-medium tracking-[0.03em] bg-sage text-ivory hover:bg-sage-deep whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
          >
            Reserve
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-ink hover:text-sage-deep transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Airy Warm Ivory Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden bg-ivory zellige-soft border-b border-stone-line px-6 pt-6 pb-10 flex flex-col justify-between min-h-[calc(100svh-4rem)] overflow-y-auto"
        >
          <div>
            <p className="text-xs tracking-[0.18em] text-champagne pb-5 border-b border-stone-line">
              {BRAND.descriptor} · {BRAND.location}
            </p>
            <div className="divide-y divide-stone-line/80">
              {MOBILE_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between min-h-[54px] font-display text-2xl sm:text-3xl text-ink hover:text-sage-deep transition-colors"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-champagne text-lg">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-stone-line space-y-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="w-full min-h-[52px] bg-sage text-ivory text-sm font-medium tracking-[0.03em] hover:bg-sage-deep transition-colors cursor-pointer"
            >
              Reserve a Treatment
            </button>
            <div className="text-xs text-ink-soft space-y-1 text-center">
              <p className="tabular-nums">Daily, {BRAND.hours}</p>
              <p>{BRAND.email}</p>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
