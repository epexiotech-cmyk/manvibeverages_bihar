import { ArrowRight, CheckCircle2, Droplets, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { PondRippleCanvas } from './PondRippleCanvas';
import { WaveDivider } from './WaveDivider';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden water-gradient pt-24 sm:pt-28"
    >
      {/* Interactive Pond Ripple Canvas */}
      <PondRippleCanvas containerRef={heroRef} className="inset-0 w-full h-full" />

      {/* Ambient Drifting Aqua Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-aqua-sky/15 blur-3xl animate-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-aqua-sky-soft/40 blur-3xl animate-float"
        style={{ animationDelay: '1.5s' }}
      />

      <div className="relative z-10 flex-1 flex items-center w-[90%] mx-auto py-4 sm:py-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
          {/* Left Column: Uses full height & wraps cleanly around the 3D bottle on mobile/tablet */}
          <div className="lg:col-span-7 text-left">
            {/* Champaran Frosted Liquid-Glass Badge */}
            <div
              aria-label={siteConfig.regionalBadge}
              className="mb-3 inline-flex max-w-full items-center gap-3 whitespace-nowrap rounded-2xl backdrop-blur-md border border-white/95 px-4 py-2 sm:px-5 sm:py-2.5 shadow-[0_0_24px_rgba(34,211,238,0.28),0_0_36px_rgba(250,204,21,0.18),0_10px_24px_-8px_rgba(14,165,233,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] select-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(165, 243, 252, 0.45) 0%, rgba(255, 248, 225, 0.92) 45%, rgba(254, 240, 138, 0.25) 68%, rgba(255, 255, 255, 0.92) 100%)',
              }}
            >
              <svg
                viewBox="0 0 44 44"
                fill="none"
                aria-hidden="true"
                className="w-9 h-9 sm:w-10 sm:h-10 shrink-0"
              >
                <defs>
                  <linearGradient
                    id="champaran-drop-grad"
                    x1="20%"
                    y1="0%"
                    x2="80%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="45%" stopColor="#0EA5E9" />
                    <stop offset="80%" stopColor="#0369A1" />
                    <stop offset="100%" stopColor="#0B4F7A" />
                  </linearGradient>
                </defs>
                {/* Top-right peak stroke leading into open upper-right gap */}
                <path
                  d="M22 4C24 6.5 25.8 9 27.3 11.2"
                  stroke="url(#champaran-drop-grad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Outer teardrop contour wrapping left, base, and lower-right */}
                <path
                  d="M22 4C15.5 12.5 9 21 9.5 29.5C10 37 16 40.5 23 40C30.5 39.5 35.5 34 35 26C34.7 22 33 18.5 30.5 15.5"
                  stroke="url(#champaran-drop-grad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Second concentric wave contour */}
                <path
                  d="M22 10.5C17 17 13.5 23 14 29C14.5 34 18.5 36.5 23.5 36C28 35.5 31 32 30.8 26.5"
                  stroke="url(#champaran-drop-grad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Inner swirling ripple arc */}
                <path
                  d="M19.5 17.5C17.5 21.5 17.5 26 19 29.5C20.5 32.5 24.5 33 27 30.5"
                  stroke="url(#champaran-drop-grad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Base ripple accent */}
                <path
                  d="M14.5 38.5C18.5 41.5 25.5 41.8 30.5 38.5"
                  stroke="url(#champaran-drop-grad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="inline-flex items-baseline gap-1.5 leading-none">
                <span className="text-[#0A2540] font-bold italic text-lg sm:text-xl md:text-[22px] tracking-tight">
                  Champaran
                </span>
                <span
                  className="font-bold text-[#C8921F] text-lg sm:text-xl md:text-[22px]"
                  style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                >
                  का अपना
                </span>
                <span className="text-[#0A2540] font-bold text-lg sm:text-xl md:text-[22px] tracking-tight">
                  Brand
                </span>
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-royal-blue leading-[1.08]">
              {siteConfig.brandName}
              <span className="block mt-1.5 sm:mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-aqua-sky-dark">
                “{siteConfig.tagline}”
              </span>
            </h1>

            {/* Invisible float spacer on mobile/tablet so text wraps around the 3D bottle */}
            <div
              aria-hidden="true"
              className="float-right w-[138px] sm:w-[215px] h-[280px] sm:h-[340px] ml-3 mb-2 lg:hidden"
            />

            <p className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-lg text-slate-ink-muted leading-relaxed">
              {siteConfig.categoryLabel} from{' '}
              <strong className="font-semibold text-royal-blue">{siteConfig.companyName}</strong>,
              proudly crafted in West Champaran, Bettiah, Bihar — delivering freshness, hygiene, and
              dependable quality for every family and occasion.
            </p>

            {/* Dual Fluid Pill CTAs */}
            <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-start sm:items-center gap-3 clear-none">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full royal-gradient px-5 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-base font-semibold text-white shadow-royal hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 text-aqua-sky-soft" />
                <span>WhatsApp Order / Dealership</span>
              </a>

              <a
                href="#purification"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-aqua-sky/35 px-5 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-base font-semibold text-royal-blue shadow-aqua hover:bg-white hover:border-aqua-sky hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Quality</span>
                <ArrowRight className="h-4 w-4 text-aqua-sky-dark group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Quick Trust Strip */}
            <div className="mt-5 sm:mt-7 clear-both inline-flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 rounded-2xl sm:rounded-3xl bg-white/75 backdrop-blur-md border border-white/80 px-4 py-2.5 sm:px-5 sm:py-3 shadow-aqua">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-sm font-semibold text-royal-blue hover:text-aqua-sky-dark hover:-translate-y-0.5 transition-all cursor-default">
                <Droplets className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-aqua-sky-dark" />
                RO Purified
              </span>
              <span className="text-aqua-sky/40 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-sm font-semibold text-royal-blue hover:text-aqua-sky-dark hover:-translate-y-0.5 transition-all cursor-default">
                <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-aqua-sky-dark" />
                UV Treated
              </span>
              <span className="text-aqua-sky/40 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-royal-blue to-aqua-sky-dark px-2.5 py-0.5 text-[10px] sm:text-xs font-extrabold tracking-wider text-white shadow-[0_2px_10px_rgba(14,165,233,0.35)] ring-1 ring-aqua-sky/50 hover:scale-105 transition-transform cursor-default">
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-aqua-sky-soft" />
                OZONIZED
              </span>
              <span className="text-aqua-sky/40 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-sm font-semibold text-royal-blue hover:text-aqua-sky-dark hover:-translate-y-0.5 transition-all cursor-default">
                <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-aqua-sky-dark" />
                Multi-Stage Filtration
              </span>
            </div>
          </div>

          {/* Right Column Spacer for Global Scroll-Driven 3D Bottle */}
          <div className="hidden lg:block lg:col-span-5 h-[520px]" aria-hidden="true" />
        </div>
      </div>

      {/* Layered SVG Wave flowing into About Section */}
      <WaveDivider fillClassName="fill-white" accentClassName="fill-aqua-sky-soft/50" />
    </section>
  );
}
