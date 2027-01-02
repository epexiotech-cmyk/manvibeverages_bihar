import { Mail, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';
import { WaveDivider } from './WaveDivider';

export function DealershipCTA() {
  const [selectedId, setSelectedId] = useState(siteConfig.inquiryOptions[0].id);
  const [selectedPack, setSelectedPack] = useState<string>('All (250 ml, 500 ml, 1 L)');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');

  const selectedOption =
    siteConfig.inquiryOptions.find((opt) => opt.id === selectedId) ??
    siteConfig.inquiryOptions[0];

  const buildCustomInquiryMessage = () => {
    const parts = [selectedOption.defaultMessage, `Pack Size: ${selectedPack}`];
    if (name.trim()) {
      parts.push(`Name: ${name.trim()}`);
    }
    if (city.trim()) {
      parts.push(`City / Area: ${city.trim()}`);
    }
    return parts.join('\n');
  };

  return (
    <section id="dealership" className="relative royal-gradient text-white overflow-hidden">
      {/* Smooth Top Wave Transition */}
      <WaveDivider
        flip
        fillClassName="fill-aqua-sky-light/40"
        accentClassName="fill-aqua-sky/20"
      />

      {/* Ambient Aqua & Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-24 h-80 w-80 rounded-full bg-aqua-sky/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 h-80 w-80 rounded-full bg-champaran-gold/15 blur-3xl"
      />

      <div className="relative w-[90%] mx-auto py-16 sm:py-24">
        <div className="lg:pl-[36%]">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-champaran-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-champaran-gold" />
              Partner &amp; Bulk Supply
            </span>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Order or Partner with {siteConfig.brandName}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-aqua-sky-soft/90">
              Serving retail outlets, distributors, hotels, restaurants, offices, and weddings
              across West Champaran &amp; Bihar.
            </p>
          </Reveal>

          {/* Open Interactive WhatsApp Quick-Inquiry Builder */}
          <Reveal delayMs={100} className="mt-10 max-w-2xl pt-8 border-t border-white/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-aqua-sky-soft mb-3.5">
              1. Select Inquiry Type
            </p>
            <div className="flex flex-wrap gap-2.5">
              {siteConfig.inquiryOptions.map((option) => {
                const active = option.id === selectedId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedId(option.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-champaran-gold text-royal-blue-dark shadow-md scale-[1.02]'
                        : 'bg-white/10 text-white/90 border border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-semibold uppercase tracking-wider text-aqua-sky-soft mt-6 mb-3">
              2. Select Bottle Size
            </p>
            <div className="flex flex-wrap gap-2">
              {['All (250 ml, 500 ml, 1 L)', ...siteConfig.packSizes.map((p) => p.size)].map(
                (packLabel) => {
                  const active = packLabel === selectedPack;
                  return (
                    <button
                      key={packLabel}
                      type="button"
                      onClick={() => setSelectedPack(packLabel)}
                      className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                        active
                          ? 'bg-aqua-sky text-royal-blue-dark shadow-md scale-[1.02]'
                          : 'bg-white/10 text-white/90 border border-white/20 hover:bg-white/20'
                      }`}
                    >
                      {packLabel}
                    </button>
                  );
                }
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-aqua-sky-soft mb-1.5"
                >
                  Your Name (Optional)
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rahul Kumar"
                  className="w-full rounded-full bg-white/10 border border-white/25 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-aqua-sky"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-city"
                  className="block text-xs font-medium text-aqua-sky-soft mb-1.5"
                >
                  City / Area (Optional)
                </label>
                <input
                  id="inquiry-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Bettiah, West Champaran"
                  className="w-full rounded-full bg-white/10 border border-white/25 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-aqua-sky"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/15">
              <a
                href={buildWhatsAppUrl(buildCustomInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Send on WhatsApp</span>
              </a>

              <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-aqua-sky-soft" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>

                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-aqua-sky-soft" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
