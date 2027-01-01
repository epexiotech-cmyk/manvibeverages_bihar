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
