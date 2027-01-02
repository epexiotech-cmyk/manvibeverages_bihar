import { Activity, Droplets, Filter, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';
import { WaveDivider } from './WaveDivider';

const STAGE_ICONS = [Filter, Droplets, ShieldCheck, Sparkles, PackageCheck, Activity];

export function PurificationProcess() {
  return (
    <section id="purification" className="relative bg-aqua-sky-light/45 overflow-hidden">
      {/* Top Wave Transition from White */}
      <WaveDivider flip fillClassName="fill-white" accentClassName="fill-aqua-sky-soft/40" />

      <div className="relative w-[90%] mx-auto py-16 sm:py-24">
        <div className="lg:pl-[36%]">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-aqua-sky-dark">
              <ShieldCheck className="h-4 w-4" />
              6-Stage Quality Standard
            </span>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-blue">
              {siteConfig.purification.heading}
            </h2>

            <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-aqua-sky-dark">
              “{siteConfig.purification.lead}”
            </p>
          </Reveal>

          {/* Box-Free 5-Step Flowing Stream */}
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute top-5 bottom-5 left-6 w-px bg-gradient-to-b from-aqua-sky/50 via-royal-blue/25 to-aqua-sky/20"
            />

            <div className="space-y-8">
              {siteConfig.purification.stages.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
                return (
                  <Reveal key={stage.step} delayMs={idx * 110}>
                    <div className="group relative flex items-start gap-5 sm:gap-6 cursor-default">
                      {/* Droplet Step Marker */}
                      <div
                        className={`relative z-10 shrink-0 flex h-12 w-12 items-center justify-center rounded-full shadow-sm group-hover:scale-110 group-hover:bg-royal-blue group-hover:text-white group-hover:shadow-aqua transition-all duration-300 ${
                          stage.highlight
                            ? 'bg-gradient-to-br from-royal-blue to-aqua-sky-dark text-white ring-4 ring-aqua-sky/30 shadow-aqua'
                            : 'bg-white/90 text-aqua-sky-dark'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full royal-gradient text-[10px] font-bold text-white group-hover:bg-champaran-gold transition-colors">
                          {stage.step}
                        </span>
                      </div>

                      <div className="relative pt-1 pb-4 border-b border-aqua-sky/20 flex-1 group-hover:translate-x-2 transition-transform duration-300">
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-0.5 w-0 bg-aqua-sky-dark group-hover:w-full transition-all duration-500 ease-out"
                        />
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-royal-blue group-hover:text-aqua-sky-dark transition-colors">
                            {stage.title}
                          </h3>
                          {stage.highlight && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-royal-blue to-aqua-sky-dark px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                              <Sparkles className="h-3 w-3 text-aqua-sky-soft" />
                              OZONIZED
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm sm:text-base text-slate-ink-muted leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Open Closing Quality Note */}
          <Reveal delayMs={150} className="mt-10 pt-6 border-t border-royal-blue/15 max-w-2xl">
            <p className="text-sm sm:text-base font-medium text-royal-blue leading-relaxed">
              {siteConfig.purification.closingNote}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Bottom Wave Transition into White */}
      <WaveDivider fillClassName="fill-white" accentClassName="fill-aqua-sky-soft/45" />
    </section>
  );
}
