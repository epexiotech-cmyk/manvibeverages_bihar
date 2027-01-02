import { Calendar, Compass, Droplets, Eye, MapPin, Target } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

export function AboutVision() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="w-[90%] mx-auto">
        <div className="lg:pl-[36%]">
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-aqua-sky-dark">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" />
                About Us
              </span>
              <span className="text-aqua-sky/40">•</span>
              <a
                href={siteConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-ink-muted hover:text-royal-blue transition-colors normal-case tracking-normal font-medium"
              >
                <MapPin className="h-3.5 w-3.5 text-aqua-sky-dark shrink-0" />
                <span>Balthar (Sikta), West Champaran, Bihar - 845307</span>
              </a>
              <span className="text-aqua-sky/40">•</span>
              <span className="inline-flex items-center gap-1.5 text-slate-ink-muted normal-case tracking-normal font-medium">
                <Calendar className="h-3.5 w-3.5 text-aqua-sky-dark shrink-0" />
                <span>Est. {siteConfig.established}</span>
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-blue">
              {siteConfig.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-slate-ink-muted leading-relaxed max-w-3xl">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Box-Free Inline Target Segments */}
            <div className="mt-8 pt-6 border-t border-aqua-sky/20">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-ink-light mb-2.5">
                Serving Purity Across
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:text-base font-semibold text-royal-blue">
                {siteConfig.targetSegments.map((segment, idx) => (
                  <span key={segment} className="group inline-flex items-center gap-3 cursor-default">
                    <span className="group-hover:text-aqua-sky-dark group-hover:-translate-y-0.5 transition-all duration-300">
                      {segment}
                    </span>
                    {idx < siteConfig.targetSegments.length - 1 && (
                      <Droplets
                        className="h-3.5 w-3.5 text-aqua-sky group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>

          {/* Open Fluid Vision & Mission (No Boxes) */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            <Reveal delayMs={120}>
              <div className="group relative pt-6 border-t-2 border-royal-blue/20 transition-all duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 left-0 h-0.5 w-0 bg-aqua-sky-dark group-hover:w-full transition-all duration-700 ease-out"
                />
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-aqua-sky-light/60 group-hover:bg-aqua-sky-light group-hover:scale-110 transition-all duration-300">
                    <Eye className="h-5 w-5 text-aqua-sky-dark shrink-0" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-royal-blue group-hover:text-aqua-sky-dark transition-colors duration-300">
                    {siteConfig.about.vision.title}
                  </h3>
                </div>
                <p className="text-base text-slate-ink-muted leading-relaxed group-hover:text-slate-ink transition-colors duration-300">
                  {siteConfig.about.vision.text}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={240}>
              <div className="group relative pt-6 border-t-2 border-champaran-gold/40 transition-all duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 left-0 h-0.5 w-0 bg-champaran-gold-dark group-hover:w-full transition-all duration-700 ease-out"
                />
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-champaran-gold-light/70 group-hover:bg-champaran-gold-light group-hover:scale-110 transition-all duration-300">
                    <Target className="h-5 w-5 text-champaran-gold-dark shrink-0" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-royal-blue group-hover:text-champaran-gold-dark transition-colors duration-300">
                    {siteConfig.about.mission.title}
                  </h3>
                </div>
                <p className="text-base text-slate-ink-muted leading-relaxed group-hover:text-slate-ink transition-colors duration-300">
                  {siteConfig.about.mission.text}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
