import { ReactNode, useEffect, useRef, useState } from 'react';

export function EightPointEmblem({
  className = 'w-5 h-5 text-champagne',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      aria-hidden="true"
      className={className}
    >
      <rect x="11" y="11" width="26" height="26" />
      <rect x="11" y="11" width="26" height="26" transform="rotate(45 24 24)" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none" opacity="0.65" />
    </svg>
  );
}

export function ZelligeDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-stone-line" />
      <EightPointEmblem className="w-4 h-4 text-champagne shrink-0" />
      <span className="h-px flex-1 bg-stone-line" />
    </div>
  );
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -28px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-sand ${containerClassName}`}>
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sand via-ivory to-sage-mist">
          <EightPointEmblem className="w-8 h-8 text-champagne mb-3" />
          <span className="font-display text-lg text-ink">{fallbackTitle}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          decoding="async"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
        />
      )}
    </div>
  );
}
