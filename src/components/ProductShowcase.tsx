import { Check, Droplets, MessageCircle, Package } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

export function ProductShowcase() {
  return (
    <section id="products" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="w-[90%] mx-auto">
        <div className="lg:pl-[36%]">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-aqua-sky-dark">
              <Package className="h-4 w-4" />
              Our Product
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-blue">
              Crafted for Everyday Purity
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-ink-muted">
              Hygienically bottled and sealed for households, businesses, hotels, restaurants, and
              events.
            </p>
          </Reveal>

          {/* Box-Free Pack Sizes Highlight (250 ml, 500 ml, 1 L) */}
          <Reveal delayMs={60} className="mt-10 pt-8 border-t border-aqua-sky/25 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-aqua-sky-dark mb-5">
              Available Bottle Sizes
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-7">
              {siteConfig.packSizes.map((pack) => (
                <div
                  key={pack.id}
                  className={`group relative pl-4 border-l-2 transition-all duration-300 ${
                    pack.highlight
                      ? 'border-aqua-sky hover:border-royal-blue'
                      : 'border-champaran-gold/70 hover:border-champaran-gold-dark'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-display text-lg sm:text-xl font-extrabold tracking-tight ${
                        pack.highlight
                          ? 'bg-gradient-to-r from-royal-blue to-aqua-sky-dark text-white shadow-aqua'
                          : 'bg-champaran-gold-light text-royal-blue border border-champaran-gold/40'
                      }`}
                    >
                      {pack.size}
                    </span>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        pack.isFlagship ? 'text-champaran-gold-dark' : 'text-aqua-sky-dark'
                      }`}
                    >
                      {pack.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-slate-ink-muted leading-snug">
                    {pack.useCase}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Manvi Beverages, I would like to enquire about Aquaessence ${pack.size} packaged drinking water.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-royal-blue hover:text-aqua-sky-dark transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-aqua-sky-dark" />
                    <span>Enquire {pack.size}</span>
                  </a>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Box-Free Featured Product(s) */}
          <div className="mt-12 space-y-12">
            {siteConfig.products
              .filter((product) => product.available)
              .map((product) => (
                <Reveal key={product.id}>
                  <div className="pt-8 border-t border-aqua-sky/25">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                      {product.badge && (
                        <span className="text-champaran-gold-dark">{product.badge}</span>
                      )}
                      {product.badge && <span className="text-aqua-sky/50">•</span>}
                      <span className="text-aqua-sky-dark">Net Quantity: {product.size}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-royal-blue">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-aqua-sky-dark">
                      {product.tagline}
                    </p>

                    <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-ink-muted leading-relaxed">
                      {product.description}
                    </p>

                    <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 max-w-2xl">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="group flex items-center gap-3 text-sm sm:text-base font-medium text-royal-blue hover:translate-x-1.5 transition-transform duration-300 cursor-default"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua-sky-light text-aqua-sky-dark group-hover:bg-aqua-sky group-hover:text-white group-hover:scale-110 transition-all duration-300">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className="group-hover:text-aqua-sky-dark transition-colors">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Manvi Beverages, I would like to enquire about retail / bulk supply of ${product.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 rounded-full royal-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-royal hover:brightness-110 hover:-translate-y-0.5 transition-all"
                      >
                        <MessageCircle className="h-5 w-5 text-aqua-sky-soft" />
                        <span>Enquire for Retail / Bulk</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
          </div>

          {/* Open Upcoming Pack Sizes Note */}
          <Reveal delayMs={120} className="mt-10 pt-6 border-t border-aqua-sky/20 max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-ink-muted">
              <Droplets className="h-4 w-4 text-aqua-sky-dark shrink-0" />
              <span>{siteConfig.upcomingPacksNote}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
