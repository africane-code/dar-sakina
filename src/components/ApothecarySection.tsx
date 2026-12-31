import { formatMad, PRODUCTS } from '../data/maisonData';
import { EditorialImage, Reveal, ZelligeDivider } from './GeometricMark';

export function ApothecarySection() {
  return (
    <section id="our-products" className="py-20 sm:py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-12">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.18em] text-terracotta mb-3">
                Our Products
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-ink leading-[1.08]">
                Small-Batch Moroccan Botanicals
              </h2>
            </div>

            <p className="text-sm sm:text-base text-ink-muted max-w-sm leading-relaxed">
              Available exclusively at reception following your treatment or by private
              request through our concierge.
            </p>
          </div>
          <ZelligeDivider />
        </Reveal>

        {/* Clean 1 / 2 / 4 column responsive photographic product showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 lg:gap-8 pt-12 sm:pt-14">
          {PRODUCTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 65}>
              <article className="group flex flex-col h-full">
                <div className="p-2 bg-sand/65 border border-stone-line group-hover:border-champagne transition-colors duration-300 mb-5">
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-mist">
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.name}
                      containerClassName="w-full h-full"
                      className="group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="truncate text-terracotta">
                    {item.category}
                  </span>
                  <span className="tabular-nums text-ink font-medium shrink-0">
                    {formatMad(item.priceMad)}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl lg:text-xl font-medium text-ink group-hover:text-sage-deep transition-colors leading-snug mb-1">
                  {item.name}
                </h3>

                <p className="text-xs text-ink-soft mb-3">
                  {item.volume} · {item.origin}
                </p>

                <p className="text-sm text-ink-muted leading-relaxed flex-1">
                  {item.notes}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Quiet conversion anchor */}
        <div className="mt-14 pt-8 border-t border-stone-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-soft leading-relaxed">
            Sample botanical products and prices shown in MAD are fictional demonstration content.
          </p>
          <a
            href="#contact"
            className="champagne-link inline-flex items-center min-h-[44px] sm:min-h-0 text-sm font-medium text-sage-deep hover:text-ink border-b border-sage/40 sm:pb-0.5 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Inquire About Our Products
          </a>
        </div>
      </div>
    </section>
  );
}
