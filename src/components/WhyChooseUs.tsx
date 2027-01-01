import { Award, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [CheckCircle2, Sparkles, ShieldCheck, HeartHandshake, Award];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative bg-gradient-to-b from-white via-water-white to-aqua-sky-light/40 py-20 sm:py-28 overflow-hidden"
    >
      <div className="w-[90%] mx-auto">
        <div className="lg:pl-[36%]">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-champaran-gold-dark">
              <MapPin className="h-3.5 w-3.5" />
              {siteConfig.regionalBadge}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-blue">
              {siteConfig.whyChooseUs.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-ink-muted">
              Built on purity, consistency, and lasting trust across West Champaran and Bihar.
            </p>
          </Reveal>

          {/* Open Fluid Typographic Grid (No Card Boxes) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 max-w-3xl">
            {siteConfig.whyChooseUs.items.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={item.id} delayMs={idx * 100}>
                  <div className="group relative pt-5 border-t border-aqua-sky/25 cursor-default">
                    <span
                      aria-hidden="true"
                      className="absolute -top-px left-0 h-0.5 w-0 bg-gradient-to-r from-aqua-sky-dark to-royal-blue group-hover:w-full transition-all duration-700 ease-out"
                    />
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-aqua-sky-light/50 text-aqua-sky-dark group-hover:bg-aqua-sky-light group-hover:scale-110 transition-all duration-300">
                        <Icon className="h-5 w-5 shrink-0" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-royal-blue group-hover:text-aqua-sky-dark transition-colors duration-300">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-ink-muted leading-relaxed group-hover:text-slate-ink transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
